angular.module('chartsModule.common.messages', [
  'chartsModule.common.states'
])
.factory('widgetMessage', [
  'widgetState',
  function (widgetState) {
    var messages = {
      NO_DATA_AVAILABLE: 'No surveys have been returned for this timeframe, measure, and/or service.\n\nPlease review your widget settings.',
      REQUEST_TIMEOUT: 'Your request has taken longer than expected to complete. \n\nPlease refresh your browser to try again, or adjust your parameters.',
      NO_SITE_PERMISSIONS: 'User permissions have been updated. Please edit or delete this widget.'
    }

    function get (state, data) {
      switch (state) {
        case widgetState.NO_DATA_AVAILABLE:
          return messages.NO_DATA_AVAILABLE

        case widgetState.PEERGROUP_N_LESS_THAN_MINIMUM:
          return 'N<' + data

        case widgetState.REQUEST_TIMEOUT:
          return messages.REQUEST_TIMEOUT

        case widgetState.NO_SITE_PERMISSIONS:
          return messages.NO_SITE_PERMISSIONS

        default:
          throw new Error('No message for current widget state: ' + state)
      }
    }

    return angular.extend(messages, {
      get: get
    })
  }
])
