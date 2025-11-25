'use strict'
angular.module('userProfileModule', [
  'ngStorage'
])
.factory('userProfileService', [
  '$sessionStorage',
  function ($sessionStorage) {
    function getUserProfile () {
      if (exists()) return $sessionStorage.userProfile
      throw new Error('user profile not found on session storage')
    }

    function getProperty (name) {
      return getUserProfile()[name]
    }

    function exists () {
      return 'userProfile' in $sessionStorage
    }

    return {
      get exists () {
        return exists()
      },
      get accountId () {
        return getProperty('accountId')
      },
      get clientId () {
        return getProperty('clientId')
      },
      get clientName () {
        return getProperty('clientName')
      },
      get services () {
        return getProperty('services')
      },
      get serviceBreakdownDefaults () {
        return getProperty('serviceBreakdownDefaults')
      },
      get token () {
        return getProperty('token')
      },
      get isMagnetSuppressed () {
        return getProperty('isMagnetSuppressed')
      },
      get isMagnetAuthorized () {
        return getProperty('isMagnetAuthorized')
      },
      get isEngagementAuthorized () {
        return getProperty('isEngagementAuthorized')
      },
      reset: function () {
        delete $sessionStorage.userProfile
      },
      // Legacy method:
      // This method not only resets the user profile but the entire session
      // storage. Use userProfileService.reset() instead.
      clearAllSessionStorage: function () {
        $sessionStorage.$reset()
      }
    }
  }
])
