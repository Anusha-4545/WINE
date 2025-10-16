(function(){
	'use strict';
	angular.module('wineApp')
	.controller('CartController', ['Api', '$window', function(Api, $window){
		const vm = this;
		vm.items = [];
		vm.load = function(){
			const token = $window.localStorage.getItem('jwt');
			if (!token) return $window.location.assign('/login');
			Api.get('/cart').then(r => { vm.items = (r.data && r.data.items) || []; Api.updateCartCountFromResponse(r.data); });
		};
		vm.total = function(){
			return vm.items.reduce((s, i) => s + (i.wine.price * i.quantity), 0);
		};
		vm.remove = function(wineId){
			Api.post('/cart/remove', { wineId }).then(() => vm.load());
		};
		vm.checkout = function(){
			Api.post('/orders/checkout', {}).then(r => {
				alert('Order placed successfully');
				$window.location.assign('/');
			});
		};
	}]);
})();

