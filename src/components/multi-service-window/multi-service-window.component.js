angular.module('multi-service-window.component.module', [
    'multi-service-window.controller.module'
])
    .component('multiservicewindowcomponent', {
        templateUrl: './components/multi-service-window/multi-service-window.html',
        bindings: {
            vertical: '@',
        },
        controller: 'multiservicewindowcontroller',
        controllerAs: 'vm'
    })