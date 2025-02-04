sap.ui.define([], function () {
    "use strict";

    return {
        setItem: function (sKey, sValue) {
            sessionStorage.setItem(sKey, JSON.stringify(sValue));
        },

        getItem: function (sKey) {
            var sValue = sessionStorage.getItem(sKey);
            return sValue ? JSON.parse(sValue) : null;
        },

        removeItem: function (sKey) {
            sessionStorage.removeItem(sKey);
        },

        clearAll: function () {
            sessionStorage.clear();
        }
    };
});