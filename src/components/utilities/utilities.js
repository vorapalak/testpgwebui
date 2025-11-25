var utilityModule = angular.module('utilityModule', [
  'utilityModule.arrays',
  'utilityModule.metrics',
  'utilityModule.questions',
  'utilityModule.moment',
  'utilityModule.metricValue',
  'utilityModule.jquery',
  'utilityModule.highcharts',
  'utilityModule.peergroup',
  'utilityModule.constants'
])

utilityModule.factory('utility', [function () {
  var utility

  utility.isValueInArray = function (value, inArray) {
    var isValueInArray = false

    inArray.forEach(function (item) {
      if (item === value) {
        // found
        isValueInArray = true
        // End loop
        return false
      } else {
        // continue searching, continue loop
        return true
      }
    })

    return isValueInArray
  }

  return utility
}])

utilityModule.filter('lowercasehyphenate', function () {
  return function (text) {
    var str = text.replace(/\s+/g, '-')
    return str.toLowerCase()
  }
})

utilityModule.filter('titleCase', function () {
  return function (input) {
    input = input || ''
    return input.replace(/([a-z])([A-Z])/g, '$1 $2')
  }
})

utilityModule.filter('characters', function () {
  return function (input, chars, breakOnWord) {
    if (isNaN(chars)) return input
    if (chars <= 0) return ''
    if (input && input.length > chars) {
      input = input.substring(0, chars)
      if (!breakOnWord) {
        var lastspace = input.lastIndexOf(' ')
        // get last space
        if (lastspace !== -1) {
          input = input.substr(0, lastspace)
        }
      } else {
        while (input.charAt(input.length - 1) === ' ') {
          input = input.substr(0, input.length - 1)
        }
      }
      return input + '...'
    }
    return input
  }
})

utilityModule.filter('splitcharacters', function () {
  return function (input, chars) {
    if (isNaN(chars)) return input
    if (chars <= 0) return ''
    if (input && input.length > chars) {
      var prefix = input.substring(0, chars / 2)
      var postfix = input.substring(input.length - chars / 2, input.length)
      return prefix + '...' + postfix
    }
    return input
  }
})

utilityModule.filter('words', function () {
  return function (input, words) {
    if (isNaN(words)) return input
    if (words <= 0) return ''
    if (input) {
      var inputWords = input.split(/\s+/)
      if (inputWords.length > words) {
        input = inputWords.slice(0, words).join(' ') + '…'
      }
    }
    return input
  }
})

utilityModule.filter('twoDecimalPointNumber', function () {
  return function (input, places) {
    if (input == null) { return 'N/A' }
    if (typeof input === 'number' && input !== undefined) {
      var number = input
      return number.toFixed(places)
    }
  }
})

utilityModule.filter('twoDecimalPointNumberEng', function () {
  return function (input, places) {
    if (input.y == null) {
      var respondentCount = getRespondentCount(input);
      if (respondentCount > 0 && respondentCount < 5)
        return 'n < 5';
      else
        return 'N/A';
    }
    if (typeof input.y === 'number' && input.y !== undefined) {
      var number = input.y;
      return number.toFixed(places)
    }
  }
})

const columnIndx = {
  name: 0,
  value: 1,
  responsecount: 2,
  respondentCount: 3,
  performanceScore: 4
}

function getRespondentCount(input) {
  if (input.surveyRespondentCount !== undefined)
    return input.surveyRespondentCount;

  for (var cnt = 0; cnt < input.series.data.length; cnt++) {
    var s = input.series.data[cnt];
    if (s.name === input.category) {
      for (var cntr = 0; cntr < s.series.options.data.length; cntr++) {
        var o = s.series.options.data[cntr];
        if (o[columnIndx.name] === input.category) {
          return o[columnIndx.respondentCount];
        }
      }
    }
  }
}

utilityModule.filter('formatNumber', function () {
  return function (val, decimalPlaces) {
    if (val == null) {
      return (0).toFixed(decimalPlaces)
    }

    if (typeof val === 'number' && val !== undefined) {
      if (val !== 0) {
        var multiplier = Math.pow(10, decimalPlaces)
        return (Math.round(val * multiplier) / multiplier).toFixed(decimalPlaces)
      }
    }
    return (0).toFixed(decimalPlaces)
  }
})

utilityModule.filter('GetyyyyMMdd', function () {
  return function (year, quarter) {
    var qrtr = (quarter * 3).toString();
    if (qrtr.length < 2) {
      qrtr = '0' + qrtr.toString();
    }
    return year.toString() + qrtr + '01';
  }
})

utilityModule.filter('GetQuarterEndDate', function () {
  return function (year, quarter) {
    if (quarter === 1) return year.toString() + '0331';
    if (quarter === 2) return year.toString() + '0630';
    if (quarter === 3) return year.toString() + '0930';
    if (quarter === 4) return year.toString() + '1231';
  }
})

utilityModule.filter('GetQuarterStartDate', function () {
  return function (year, quarter) {
    if (quarter === 1) return year.toString() + '0101';
    if (quarter === 2) return year.toString() + '0401';
    if (quarter === 3) return year.toString() + '0701';
    if (quarter === 4) return year.toString() + '1001';
  }
})