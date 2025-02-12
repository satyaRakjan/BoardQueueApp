sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device",
    "zobre/model/ListTable",
    "zobre/model/CreateQueueTable",
], 
function (JSONModel, Device,ListTable,CreateQueueTable) {
    "use strict";
    // {
    //     Name : "ReFetch",
    //     Key : false,
    //     Type : String,
    //     Filter : true,
    //     Visible : false,
    //     Label : "Filter Table",
    //     TableConfig:{
    //         RowType :"CheckBox",
    //         Importance:"High",
    //         hAlign:"Center",
    //     },
    //     FilterConfig:{
    //         Goup:"Second",
    //         FilterType :"CheckBox",
    //         visibleInFilterBar:true,
    //     }
    // },
   


    return {
   
        structure: function () {
            var Model = {
                "UsedList" : ListTable.UsedList,
                "CreateQueueForm": CreateQueueTable.CreateQueueForm,
                "CreateQueueTable": CreateQueueTable.CreateQueue,
                "DetailHeader" : CreateQueueTable.DetailHeader
            }
            return Model
            
            // var oModel = new JSONModel(Device);
            // oModel.setDefaultBindingMode("OneWay");
            // return oModel;
        },
        // Database: function (){
        //     var Model = {
        //         "ListDB" : ListDB
        //     }
        //     return Model

        // }
    };

});