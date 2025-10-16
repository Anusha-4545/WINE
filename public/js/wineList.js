(function(){
	'use strict';
	angular.module('wineApp')
	.controller('WineListController', ['Api', '$window', function(Api, $window){
		const vm = this;
		vm.wines = [];
		vm.cartItems = {}; // Track quantities for each wine
		
		vm.load = function(){
			Api.get('/wines').then(r => { 
				vm.wines = r.data; 
				vm.loadCartItems(); // Load current cart quantities
			});
		};
		
		vm.loadCartItems = function(){
			const token = $window.localStorage.getItem('jwt');
			if (!token) return;
			Api.get('/cart').then(r => {
				const items = (r.data && r.data.items) || [];
				vm.cartItems = {};
				items.forEach(item => {
					vm.cartItems[item.wine._id] = item.quantity;
				});
			});
		};
		
		vm.addToCart = function(wineId){
			const token = $window.localStorage.getItem('jwt');
			if (!token) return $window.location.assign('/login');
			Api.post('/cart/add', { wineId, quantity: 1 }).then(r => {
				Api.updateCartCountFromResponse(r.data);
				vm.cartItems[wineId] = 1; // Update local state
			});
		};
		
		vm.increaseQuantity = function(wineId){
			const token = $window.localStorage.getItem('jwt');
			if (!token) return $window.location.assign('/login');
			Api.post('/cart/add', { wineId, quantity: 1 }).then(r => {
				Api.updateCartCountFromResponse(r.data);
				vm.cartItems[wineId] = (vm.cartItems[wineId] || 0) + 1;
			});
		};
		
		vm.decreaseQuantity = function(wineId){
			const token = $window.localStorage.getItem('jwt');
			if (!token) return $window.location.assign('/login');
			
			if (vm.cartItems[wineId] <= 1) {
				// Remove item completely
				Api.post('/cart/remove', { wineId }).then(r => {
					Api.updateCartCountFromResponse(r.data);
					delete vm.cartItems[wineId];
				});
			} else {
				// Decrease quantity by removing and re-adding with new quantity
				const newQuantity = vm.cartItems[wineId] - 1;
				Api.post('/cart/remove', { wineId }).then(() => {
					return Api.post('/cart/add', { wineId, quantity: newQuantity });
				}).then(r => {
					Api.updateCartCountFromResponse(r.data);
					vm.cartItems[wineId] = newQuantity;
				});
			}
		};
	}]);
})();

