angular.module('breakout.service.module', []).factory('breakoutService', [
function ()
{
    return {
        getBreakoutTypes: getBreakoutTypes,
        setDefaultBreakoutType: setDefaultBreakoutType,
        getBreakoutTypeLabelForId: getBreakoutTypeLabelForId,
        getBreakoutTypeIdForLabel: getBreakoutTypeIdForLabel
    }

    function getBreakoutTypes() {
        var values = [
            { id: 1, label: 'Unit' },
            { id: 2, label: 'Site' }
        ];
        return values;
    }

    function setDefaultBreakoutType() {
       var breakoutTypes = getBreakoutTypes();
       var selectedType = breakoutTypes[0].id;
    }

    function getBreakoutTypeLabelForId(typeId) {
        var typeLabel = '';
        var breakoutTypes = getBreakoutTypes();
        var keepLooping = true;
        breakoutTypes.forEach(function(bt)
        {
            if(keepLooping && bt.id == typeId)
            {
                typeLabel = bt.label;
                keepLooping = false;
            }
        })
        return typeLabel;
    }

    function getBreakoutTypeIdForLabel(typeLabel) {
        var typeId = '';
        var breakoutTypes = getBreakoutTypes();
        var keepLooping = true;
        breakoutTypes.forEach(function(bt)
        {
            if(keepLooping && bt.label == typeLabel)
            {
                typeId = bt.id;
                keepLooping = false;
            }
        })
        return typeId;
    }
}]);