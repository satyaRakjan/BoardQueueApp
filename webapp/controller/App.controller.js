sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/f/library",
], (Controller, History, fioriLibrary) => {
    "use strict";

    return Controller.extend("zobre.controller.App", {
        onInit() {
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oRouter.attachRouteMatched(this.onRouteMatched, this);
            this.oRouter.attachBeforeRouteMatched(this.onBeforeRouteMatched, this);
        },
        
      onBeforeRouteMatched: function (oEvent) {
        var oModel = this.getOwnerComponent().getModel("Layout");
        var sBackURL = History.getInstance().getPreviousHash();
        var sLayout = oEvent.getParameters().arguments.layout;
        // If there is no layout parameter, query for the default level 0 layout (normally OneColumn)
        if (!sLayout) {
          var oNextUIState = this.getOwnerComponent()
            .getHelper()
            .getNextUIState(0);
          sLayout = oNextUIState.layout;
        }

        // Optional UX improvement:
        // The app may want to hide the old view early (before the routing hides it)
        // to prevent the view being temporarily shown aside the next view (during the transition to the next route)
        // if the views for both routes do not match semantically
        var oViewFCL = this.getView().byId("fcl");

     
        if (sLayout) {
          oModel.setProperty("/layout", sLayout);
        }
      },

      _updateLayout: function (sLayout) {
        var oModel = this.getOwnerComponent().getModel();

        // If there is no layout parameter, query for the default level 0 layout (normally OneColumn)
        if (!sLayout) {
          var oNextUIState = this.getOwnerComponent()
            .getHelper()
            .getNextUIState(0);
          sLayout = oNextUIState.layout;
        }

        // Update the layout of the FlexibleColumnLayout
        if (sLayout) {
          oModel.setProperty("/layout", sLayout);
        }
      },

      onRouteMatched: function (oEvent) {
        var sRouteName = oEvent.getParameter("name"),
          oArguments = oEvent.getParameter("arguments");

        this._updateUIElements();
        this.currentRouteName = sRouteName;
        this.type = oArguments.type;
        this.PO = oArguments.PO;
        this.Origin = oArguments.Origin;
        this.Date = oArguments.Date;
        if (window.performance) {
        }
        if (performance.navigation.type == performance.navigation.TYPE_RELOAD) {
          if (sRouteName === "RouteDetail") {
            this.oRouter.navTo(
              "RouteApp",
              {
                layout: fioriLibrary.LayoutType.OneColumn,
                // Date: this.Date,
                PO: this.PO,
              },
              true
            );
            this.oRouter.navTo(
              "RouteDetail",
              {
                layout: fioriLibrary.LayoutType.TwoColumnsMidExpanded,
                PO: this.PO,
              },
              true
            );
            // this._updateLayout(fioriLibrary.LayoutType.MidColumnFullScreen);
          }
          // this.oRouter.navTo(
          //   "RouteDetail",
          //   {
          //     layout: fioriLibrary.LayoutType.MidColumnFullScreen,
          //     Date: oEvent.getParameter("arguments").Date,
          //     PO: oEvent.getParameter("arguments").PO,
          //     type: oEvent.getParameter("arguments").type,
          //   },
          //   true
          // );
        } else {
        }

        // Save the current route name
      },

      onStateChanged: function (oEvent) {
        var bIsNavigationArrow = oEvent.getParameter("isNavigationArrow"),
          sLayout = oEvent.getParameter("layout");
        this._updateUIElements();

        // Replace the URL with the new layout if a navigation arrow was used
        if (bIsNavigationArrow) {
          this.oRouter.navTo(
            this.currentRouteName,
            {
              layout: sLayout,
              PO: this.PO,
            },
            true
          );
        }
      },

      // Update the close/fullscreen buttons visibility
      _updateUIElements: function () {
        var oModel = this.getOwnerComponent().getModel("Layout");
        var oUIState = this.getOwnerComponent().getHelper().getCurrentUIState();
        oModel.setData(oUIState, true);
      },

      onExit: function () {
        this.oRouter.detachRouteMatched(this.onRouteMatched, this);
        this.oRouter.detachBeforeRouteMatched(this.onBeforeRouteMatched, this);
        // var myLocation = location;
        // myLocation.reload();
      },
    });
});