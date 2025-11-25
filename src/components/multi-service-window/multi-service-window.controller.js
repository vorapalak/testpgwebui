angular.module('multi-service-window.controller.module', [
	'multi-service-window.service.module',
]).controller('multiservicewindowcontroller', [
	'$scope',
	'$sessionStorage',
	'multiservicewindowservice',
	function ($scope, $sessionStorage, multiservicewindowservice) {
		var vm = this;
		vm.serviceSelections = []
		
		$('[data-toggle="tooltip"]').tooltip();
		app.directive('tooltip', function (vm) {
			return {
				restrict: 'A',
				link: function (scope, element, attr) {
					$(element).hover(function () {
						$(element).tooltip('show');
					}), function () {
						$(element).tooltip('hide');
					}
				}
			};
		});

		$scope.$on('px-radial-scent-reset', function()
		{
			var prevServiceSelections = angular.copy(multiservicewindowservice.prevServiceSelections);
			vm.serviceSelections = prevServiceSelections;
		});

		$scope.$watch('vm.serviceSelections', function(newValue, oldValue) {
			multiservicewindowservice.currServiceSelections = newValue;
		}, true);

		$scope.ControlValueChanged = function(service)
		{
			if(service != null && !service.checked)
				RestoreServiceDefaults(service);
			
			EmitServiceSelections();
		}

		function RestoreServiceDefaults(service)
		{
			var curr = null;
			var keepGoing = true;
			angular.forEach(vm.servicesDefaults, function(svc)
			{
                if(keepGoing)
				{
					if(svc.serviceId == service.serviceId)
					{
						curr = svc;
						keepGoing = false;
					}
				}
			});
			
			if(curr != null)
			{
				var svc = CreateServiceObject(curr);
				svc.checked = false;

				keepGoing = true;
				var index = null;
				var cntr = 0;
				angular.forEach(vm.serviceSelections, function(svc)
				{
					if(keepGoing)
					{
						if(svc.serviceId == curr.serviceId)
						{
							index = cntr;
							keepGoing = false;
						}
						else
							cntr++;
					}
				});
				if(index != null)
					vm.serviceSelections.splice(index, 1, svc);
			}
		}

		$scope.IsUnitDisabled = function(service)
		{
			var disabled = service.disableUnit;
			if(!service.checked)
				disabled = true;			
			return disabled;
		}

		$scope.IsSiteDisabled = function(service)
		{
			var disabled = service.disableSite;
			if(!service.checked)
				disabled = true;
			return disabled;
		}

		$scope.IsBenchmarkDisabled = function(service)
		{
			var disabled = !service.checked;
			return disabled;
		}

		$scope.SelectAll = function()
		{
			angular.forEach(vm.serviceSelections, function (svc)
			{
				if(!svc.checked)
					svc.checked = true;
			});
			EmitServiceSelections();
		}

		function EmitServiceSelections()
		{
			$scope.$emit('multi-service-window-changed', vm.serviceSelections);
		}

		$scope.ClearAll = function()
		{
			ReadServicesDefaultsFromSession();
			angular.forEach(vm.serviceSelections, function (svc)
			{
				svc.checked = false;
				RestoreServiceDefaults(svc);
			});
			EmitServiceSelections();
		}		

		function ReadServicesDefaultsFromSession()
		{
			vm.servicesDefaults = $sessionStorage.userProfile.servicesDefaults;
		}
		
		LoadServices();
		function LoadServices()
		{
			var serviceSelections = [];

			ReadServicesDefaultsFromSession();
			angular.forEach(vm.servicesDefaults, function (svc)
			{
				if (svc.peerGroups.length > 0)
				{
					var service = CreateServiceObject(svc);
					serviceSelections.push(service);
				}
			});
			vm.serviceSelections = serviceSelections;
			multiservicewindowservice.currServiceSelections = angular.copy(serviceSelections);
			multiservicewindowservice.prevServiceSelections = angular.copy(serviceSelections);
		}

		function CreateServiceObject(svc)
		{
			var selectedPeergroup = svc.peerGroups[0];
			angular.forEach(svc.peerGroups, function (pg)
			{
				if (pg.peerGroupId == svc.defaultPeerGroupId)
					selectedPeergroup = pg;
			});			
			var service =
			{
				'checked': true,
				'serviceId': svc.serviceId,
				'serviceName': svc.serviceName,
				'breakoutType': svc.defaultBreakoutType,
				'unitChecked': svc.defaultBreakoutType == 'Unit' ? true : false,
				'siteChecked': svc.defaultBreakoutType == 'Site' ? true : false,
				'disableSite': svc.disableSite,
				'disableUnit': svc.disableUnit,
				'defaultPeerGroupId': svc.defaultPeerGroupId,
				'peerGroups': svc.peerGroups,
				'selectedPeergroup': selectedPeergroup
			}
			return service;
		}
	}
])