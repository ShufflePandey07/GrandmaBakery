import React, { useEffect, useState } from 'react';
import { Package, User, Mail, Phone, MapPin, Calendar, DollarSign, CheckCircle } from 'lucide-react';
import API from '../../services/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await API.get('/api/orders/all');
      setOrders(res.data.orders || []);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
      setError('Failed to load orders. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const statusFlow = ['Pending', 'Packing', 'Dispatched', 'Delivered'];

  const getStatusIndex = (status) => {
    return statusFlow.indexOf(status);
  };

  const isStatusDisabled = (orderStatus, buttonStatus) => {
    const orderIndex = getStatusIndex(orderStatus);
    const buttonIndex = getStatusIndex(buttonStatus);
    
    // Disable if button status is before current status
    if (buttonIndex < orderIndex) return true;
    
    // Disable if trying to skip a status (can only move to next status)
    if (buttonIndex > orderIndex + 1) return true;
    
    // Disable if already at this status
    if (buttonIndex === orderIndex) return true;
    
    return false;
  };

  const updateStatus = async (id, newStatus) => {
    const order = orders.find(o => o._id === id);
    
    if (isStatusDisabled(order.status, newStatus)) {
      return;
    }

    try {
      await API.put(`/api/orders/${id}/status`, { status: newStatus });
      setOrders(prev => prev.map(o => 
        o._id === id ? { ...o, status: newStatus } : o
      ));
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update order status. Please try again.');
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Packing': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Dispatched': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Delivered': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => o.status === filter);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-900"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-800 mb-4">{error}</p>
          <button
            onClick={fetchOrders}
            className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Management</h1>
          <p className="text-gray-600">Manage and track all customer orders</p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 bg-white rounded-lg shadow p-2 flex gap-2 overflow-x-auto">
          {['all', ...statusFlow].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 rounded-md font-medium transition-colors whitespace-nowrap ${
                filter === status
                  ? 'bg-amber-900 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {status === 'all' ? 'All Orders' : status}
              {status !== 'all' && (
                <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-white bg-opacity-20">
                  {orders.filter(o => o.status === status).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-600">
                {filter === 'all' 
                  ? 'There are no orders yet.' 
                  : `No orders with status "${filter}".`}
              </p>
            </div>
          ) : (
            filteredOrders.map(order => (
              <div key={order._id} className="bg-white rounded-lg shadow hover:shadow-md transition-shadow">
                <div className="p-6">
                  {/* Order Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-4 pb-4 border-b">
                    <div className="flex-1 min-w-[200px]">
                      <div className="flex items-center gap-2 mb-2">
                        <Package className="w-5 h-5 text-amber-900" />
                        <span className="font-mono text-sm font-semibold text-gray-900">
                          #{order._id.slice(-12)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(order.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                        <div className="flex items-center gap-1 text-2xl font-bold text-gray-900">
                          <span className="text-lg font-bold">Rs</span>

                          <span>{order.totalAmount?.toFixed(2) || order.total?.toFixed(2) || '0.00'}</span>
                        </div>
                      </div>
                      <div className={`px-4 py-2 rounded-full font-medium border-2 ${getStatusColor(order.status)}`}>
                        {order.status}
                      </div>
                    </div>
                  </div>

                  {/* Customer Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pb-4 border-b">
                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900 mb-3">Customer Information</h3>
                      
                      <div className="flex items-start gap-3">
                        <User className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-600">Name</p>
                          <p className="font-medium text-gray-900">
                            {order.fullName || order.user?.name || 'N/A'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-600">Email</p>
                          <p className="font-medium text-gray-900">
                            {order.email || order.user?.email || 'N/A'}
                          </p>
                        </div>
                      </div>

                      {order.phone && (
                        <div className="flex items-start gap-3">
                          <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                          <div>
                            <p className="text-sm text-gray-600">Phone</p>
                            <p className="font-medium text-gray-900">{order.phone}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-semibold text-gray-900 mb-3">Delivery Details</h3>
                      
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div>
                          <p className="text-sm text-gray-600">Address</p>
                          <p className="font-medium text-gray-900">
                            {order.address || 'Not provided'}
                          </p>
                        </div>
                      </div>

                      {order.paymentMethod && (
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-gray-400 mt-0.5" />
                          <div>
                            <p className="text-sm text-gray-600">Payment Method</p>
                            <p className="font-medium text-gray-900">{order.paymentMethod}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Order Items */}
                  {order.items && order.items.length > 0 && (
                    <div className="mb-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Order Items</h3>
                      <div className="space-y-2">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded">
                            <div className="flex-1">
                              <p className="font-medium text-gray-900">{item.name}</p>
                              <p className="text-sm text-gray-600">Quantity: {item.qty || item.quantity}</p>
                            </div>
                            <p className="font-semibold text-gray-900">
                              Rs {(item.price * (item.qty || item.quantity)).toFixed(2)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Status Update Buttons */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Update Order Status</h3>
                    <div className="flex flex-wrap gap-2">
                      {statusFlow.map(status => {
                        const disabled = isStatusDisabled(order.status, status);
                        const isCurrent = order.status === status;
                        
                        return (
                          <button
                            key={status}
                            onClick={() => updateStatus(order._id, status)}
                            disabled={disabled}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${
                              isCurrent
                                ? 'bg-amber-900 text-white cursor-default'
                                : disabled
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-amber-900 hover:text-amber-900'
                            }`}
                          >
                            {isCurrent && <span className="mr-2">✓</span>}
                            {status}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Orders can only progress to the next status sequentially
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;