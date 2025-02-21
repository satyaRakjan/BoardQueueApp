sap.ui.define([
    "sap/ui/core/UIComponent",
    "zobre/model/models",
    "sap/ui/model/json/JSONModel",
    "sap/f/library",
    "sap/ui/core/EventBus",
    "sap/ui/core/Component",
    "sap/base/util/UriParameters",
    "sap/f/FlexibleColumnLayoutSemanticHelper",
    "sap/ui/core/routing/HashChanger",
    "sap/ui/core/routing/History",
    "zobre/model/structure",
], (UIComponent, models,JSONModel,
    fioriLibrary,
    EventBus,
    Component,
    UriParameters,
    FlexibleColumnLayoutSemanticHelper,
    HashChanger,
    History,structure) => {
    "use strict";
    var LayoutType = fioriLibrary.LayoutType;
    
    return UIComponent.extend("zobre.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init:function() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);
            var oModel = new JSONModel();
            this.setModel(oModel, "Layout");
            // var oMydata = new sap.ui.model.json.JSONModel(); 
            //  oMydata.loadData("zobre/model/UsedList.json"); 
            // console.log(oMydata)
            // set the device model
            this.setModel(models.createDeviceModel(), "device");
            this.setModel(structure.structure(), "structureList");
            this.setModel(this.getModel("ZOBRE"));
            // this.setModel(this.getModel("API_CV_ATTACHMENT_SRV"));
            // enable routing
            this.getRouter().initialize();
        },
        getHelper: function () {
            var oFCL = this.getRootControl().byId("fcl"),
              oParams = UriParameters.fromQuery(window.location.search),
              oSettings = {
                defaultTwoColumnLayoutType: LayoutType.TwoColumnsMidExpanded,
                mode: oParams.get("mode"),
                initialColumnsCount: oParams.get("initial"),
                maxColumnsCount: oParams.get("max"),
              };
            return FlexibleColumnLayoutSemanticHelper.getInstanceFor(
              oFCL,
              oSettings
            );
          },
    });
});