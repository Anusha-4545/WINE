(function() {
	'use strict';

	window.apiBase = '/api';

	angular.module('wineApp', [])
	.factory('Auth', ['$window', function($window) {
		const key = 'jwt';
		return {
			set(t){ $window.localStorage.setItem(key, t); },
			get(){ return $window.localStorage.getItem(key); },
			clear(){ $window.localStorage.removeItem(key); }
		};
	}])
	.factory('Api', ['$http', 'Auth', function($http, Auth){
		function headers(){
			const t = Auth.get();
			return t ? { Authorization: 'Bearer ' + t } : {};
		}
		function updateCartCountFromResponse(data){
			if (data && data.items) {
				const count = data.items.reduce((s,i)=>s+i.quantity,0);
				const el = document.getElementById('cartCount');
				if (el) el.textContent = String(count);
			}
		}
		return {
			get: (url) => $http.get(window.apiBase + url, { headers: headers() }),
			post: (url, data) => $http.post(window.apiBase + url, data, { headers: headers() }),
			updateCartCountFromResponse
		};
	}]);
})();

