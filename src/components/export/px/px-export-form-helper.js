/* global URL */
angular.module('pxExportForm.helper', [
  'userProfileModule',
  'npsUnitApi',
  'npsCategoryApi',
  'peergroupApi',
  'npsExportTimeframeApi',
  'pxExportApi',
  'pxDateApi'
])
  .factory('pxExportFormHelper', [
    'userProfileService',
    'npsUnitApi',
    'npsCategoryApi',
    'peergroupApi',
    'npsExportTimeframeApi',
    'pxExportApi',
    'pxDateApi',
    '$q',
    'timeFrameUtility',
    function (
      userProfile,
      npsUnitApi,
      npsCategoryApi,
      peergroupApi,
      npsExportTimeframeApi,
      pxExportApi,
      pxDateApi,
      $q,
      timeFrameUtility
    ) {
      return {

        getServices: getServices,
        getAllDefaultBreakdownTypes: getAllDefaultBreakdownTypes,
        getDefaultBreakdownTypeForService: getDefaultBreakdownTypeForService,
        getUnits: getUnits,
        getUnitsByServiceBreakout: getUnitsByServiceBreakout,
        getCategories: getCategories,
        getQuestions: getQuestions,
        unselectQuestions: unselectQuestions,
        getPeergroups: getPeergroups,
        getTimeframe: getTimeframe,
        getPxCustomTimeframe: getPxCustomTimeframe,
        getSelectedIds: getSelectedIds,
        getSelectedUnits: getSelectedUnits,
        createExport: createExport,
        removeDuplicateQuestions: removeDuplicateQuestions,
        getAllSelectedQuestionFromFilteredIds: getAllSelectedQuestionFromFilteredIds,
        getCategoriesWithQuestionsSelected: getCategoriesWithQuestionsSelected,
        getSelectedDateType: getSelectedDateType,
        getQuarterYear: getQuarterYear,
        sortTimeFrame: sortTimeFrame
      }

      function getSelectedDateType() {
        return pxDateApi.query({
        })
      }

      function labelComparer(a, b) {
        var la = a.label.toUpperCase()
        var lb = b.label.toUpperCase()

        if (la < lb) return -1
        if (la > lb) return 1

        return 0
      }

      function timeframeComparer(a, b) {
        return b.year - a.year
      }

      function quarterComparer(a, b) {
        return a.id - b.id
      }

      function getServices() {
        return userProfile.services.map(function (s) {
          return {
            id: s.serviceId,
            label: s.serviceName
          }
        }).sort(labelComparer)
      }

      function getAllDefaultBreakdownTypes() {
        return userProfile.serviceBreakdownDefaults.map(function (b) {
          return {
            id: b.serviceId,
            label: b.defaultBreakdownType
          };
        })
      }

      function getDefaultBreakdownTypeForService(service) {
        var defaultType = 'Unit';
        var keepLooping = true;
        var sefaultBreakoutTypeForServices = getAllDefaultBreakdownTypes()
        sefaultBreakoutTypeForServices.forEach(function (element) {
          if (keepLooping && element.id == service.id) {
            defaultType = element.label;
            keepLooping = false
          }
        });
        return defaultType;
      }

      function getUnits(service) {
        return npsUnitApi.query({
          accountId: userProfile.accountId,
          serviceId: service.id
        }, function (units) {
          units.sort(labelComparer)
        })
      }

      function getUnitsByServiceBreakout(service, breakoutType) {
        return npsUnitApi.query({
          accountId: userProfile.accountId,
          serviceId: service.id,
          breakdownType: breakoutType
        }, function (units) {
          units.sort(labelComparer)
        })
      }

      function getCategories(service) {
        return npsCategoryApi.query({
          serviceId: service.id
        }, function (categories) {
          categories.sort(labelComparer)
        })
      }

      function getQuestions(categories) {
        return categories
          .filter(function (c) {
            return c.selected
          })
          .reduce(function (a, c) {
            return a.concat(c.questions)
          }, []).sort(labelComparer)
      }

      function removeDuplicateQuestions(questions) {
        return questions.reduce(function (filtered, question) {
          var exists = filtered.some(function (q) {
            return q.id === question.id
          })
          if (!exists) filtered.push(question)
          return filtered
        }, []).sort(labelComparer)
      }

      function getAllSelectedQuestionFromFilteredIds(allQuestions, filteredQuestions) {
        var questionsSelected = allQuestions.reduce(function (aggregate, question) {
          var query = filteredQuestions.filter(function (q) {
            return q.id === question.id && q.selected
          })
          return aggregate.concat(query)
        }, [])

        return getSelectedIds(questionsSelected)
      }

      function getCategoriesWithQuestionsSelected(categories, questionsIds) {
        const questions = getQuestions(categories)

        return categories
          .filter(function (category) {
            return category.selected
          }).map(function (categorySelected) {
            return {
              id: categorySelected.id,
              questionsId: categorySelected.questions.reduce(function (aggregate, question) {
                var query = questions.filter(function (q) {
                  return q.id === question.id && q.selected
                })
                return aggregate.concat(query)
              }, []).map(function (item) { return item.id })
            }
          })
      }

      function unselectQuestions(questions, selectedQuestions) {
        return questions.map(function (question) {
          var item = selectedQuestions.filter(function (x) {
            return x.id === question.id
          })
          question.selected = item.length > 0 && item[0].selected
          return question
        })
      }

      function getPeergroups(service, css, accountId) {
        var siteIdArray = []

        css.forEach(function (item) {
          if (item.selected) {
            siteIdArray.push(item.cssId)
          }
        })

        return peergroupApi.queryByCss({
          serviceId: service.id,
          CssIds: siteIdArray,
          ClientId: accountId

        }, function (peergroups) {
          peergroups.sort(labelComparer)
        })
      }

      function getTimeframe(dashboard) {
        if (dashboard === 'nsci') {
          return npsExportTimeframeApi.nsciquery(function (timeframe) {
            sortTimeFrame(timeframe);
          })
        }
        else if (dashboard === 'px') {
          return npsExportTimeframeApi.query(function (timeframe) {
            sortTimeFrame(timeframe);
          })
        }
      }

      function getPxCustomTimeframe() {
        return npsExportTimeframeApi.pxcustomtimeframequery(function (timeframe) {
          sortTimeFrame(timeframe);
        })
      }

      function sortTimeFrame(timeframe) {
        timeframe.sort(timeframeComparer)
        timeframe.forEach(function (tf) {
          tf.quarters.sort(quarterComparer)
        })
        return timeframe;
      }

      function getSelectedIds(items) {
        return items.filter(function (i) {
          return i.selected
        }).map(function (i) {
          return i.id
        })
      }

      function getSelectedUnits(units) {
        return units.filter(function (unit) {
          return unit.selected
        }).map(function (unit) {
          return {
            unitId: unit.id,
            cssId: unit.cssId
          }
        })
      }

      function createExport(options, cancellation) {
        const optionsAndAccount = angular.extend({}, options, {
          accountId: userProfile.accountId
        })

        return pxExportApi
          .createExport(optionsAndAccount, cancellation)
          .then(function (blob) { return blob }, function (error) {
            if (error.type === pxExportApi.errorTypes.REQUEST_CANCELLED) return $q.reject(null)
            return $q.reject(getExportErrorMessage(error))
          })
      }

      function getExportErrorMessage(error) {
        const errorTypes = pxExportApi.errorTypes

        switch (error.type) {
          case errorTypes.NO_DATA_AVAILABLE:
            return 'There was no data return for your parameters.'

          case errorTypes.RESPONSE_ERROR:
            return 'Export failed due to a back end error. ' +
              'Please contact the Client Support Desk at ' +
              'clientsupportdesk@pressganey.com to report this error.'

          default:
            throw new Error('Can\'t get message for error type: ' + error.type)
        }
      }

      function getQuarterYear() {
        var pxQuarterLookBack = -3;
        var currentDate = new Date();
        var previousQuarterDate = timeFrameUtility.addMonths(currentDate, pxQuarterLookBack);
        var quarterYear = timeFrameUtility.getQuarterYearFromDate(previousQuarterDate);
        return quarterYear;
      }
    }
  ])