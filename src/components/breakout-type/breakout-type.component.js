angular.module('breakoutType.component.module', [
    'breakoutType.controller.module'
])
    .component('breakoutType', {
        templateUrl: './components/breakout-type/breakout-type.html',
        bindings: {
            vertical: '@',
            component: '@'
        },
        controller: 'breakoutTypeController',
        controllerAs: 'vm'
    })