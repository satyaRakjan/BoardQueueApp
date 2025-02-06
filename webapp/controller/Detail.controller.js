sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/f/library",
    "zobre/utill/SessionStorageHelper",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/FilterOperator",
], (Controller, History, fioriLibrary,SessionStorageHelper,JSONModel,FilterOperator) => {
    "use strict";

    return Controller.extend("zobre.controller.Detail", {
        onInit() {
            this._oDataModel = this.getOwnerComponent().getModel("ZOBRE");
            this.structureList =  this.getOwnerComponent().getModel("structureList");
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oRouter.getRoute("RouteDetail").attachPatternMatched(this.onRouteMatched, this);
            this.oTable = this.getView().byId("detailTable");
            var oBtn = new JSONModel({
              fullScreen: true,
              exitFullScreen: false,
              close: true,
            });
            this.getView().setModel(oBtn, "buttons");

            var oModel = new JSONModel({
              Detail: "",
              ItemList:[],
            })
            this.getView().setModel(oModel, "Detail");
        },
        
      onBeforeRouteMatched: function (oEvent) {
     
      },
      onRouteMatched: function (oEvent) {
        var oStoredUser = SessionStorageHelper.getItem("DetialObject");
        this.oFCL = this.getView().getParent().getParent();
        this.oButtons = this.getView().getModel("buttons");
        this.ViewModel = this.getView().getModel("Detail");
        this.ViewModel.setProperty("/Detail", oStoredUser);
        var dataModel = this.getOwnerComponent().getModel("CreateQList");
        // this.ViewModel.setProperty("/ItemList", dataModel.oData);
        // var oModel = new JSONModel({
        //   CreateQueue:dataModel.oData
        // });
        console.log("User Data from sessionStorage:", oStoredUser);
        this.bidingTable();
        
        var filter = [new sap.ui.model.Filter("Queue", FilterOperator.EQ, oStoredUser.Queue)]
        var getOdata =   this.fetchOdata("QueueHeaderSet","NavItem",filter);
        getOdata.then(function (data) { 
          if(data.results){
            console.log(data)
            this.ViewModel.setProperty("/ItemList", data.results[0].NavItem.results);
          }

          // this._BidingView();

        }.bind(this))
        .catch(function (oError) {
          console.error(oError);
        });

        // var getOdata =   this.fetchOdata("QueueHeaderSet",false,[new sap.ui.model.Filter("QueueDate", FilterOperator.EQ, "20250205"),]);
        // getOdata.then(function (data) { 
        //   if(data.results){
        //     console.log(data.results)
        //     // this.getView().setModel(this._oDataModel);
        //     this.ViewModel.setProperty("/QueueList", data.results);
        //   }

        //   this._BidingView();

        // }.bind(this))
        // .catch(function (oError) {
        //   console.error(oError);
        // });

      },
      bidingTable: function(){
        var that = this;
        that.structureList.CreateQueueTable.forEach(item => {
          // Create label
      
          // Create input field based on type
          var  oColumn = new sap.ui.table.Column({
            label: item.Label,
            width:item.width
            // width: "11rem",
            // visible: val.visible,
            // sortProperty: val.valueID,
            // filterProperty: val.valueID,
          });
          var setTemplate =  new sap.m.Text({
            text: {
              path: "Detail>" + item.Name,
            },
          });;
          switch (item.Type) {
              case "Date":
               
                  break;
              case "Time":
              
                  break;
              case "ValueHelp":
               
                  break;
              default:
                setTemplate = new sap.m.Text({
                  text: {
                    path: "Detail>" + item.Name,
                  },
                });
               
          }
          oColumn.setTemplate(setTemplate);
          that.oTable.addColumn(oColumn);
          that.oTable.bindAggregation(
            "rows",
            {
              path: "Detail>/ItemList",
              // parameters: { arrayNames: ["Order"] },
            },
            true
          );

      
      
    });

      },
      onFullScreen: function () {
        this.oFCL.setLayout(fioriLibrary.LayoutType.MidColumnFullScreen);
        this.oButtons.setProperty("/fullScreen", false);
        this.oButtons.setProperty("/exitFullScreen", true);
      },
      onClose: function () {
        this.oButtons.setProperty("/fullScreen", true);
        this.oButtons.setProperty("/exitFullScreen", false);
        this.oRouter.navTo(
          "RouteApp",
          {
            layout: fioriLibrary.LayoutType.OneColumn,
          },
          true
        );
      },
      onExitFullScreen: function () {
        this.oFCL.setLayout(fioriLibrary.LayoutType.TwoColumnsMidExpanded);
        this.oButtons .setProperty("/fullScreen", true);
        this.oButtons .setProperty("/exitFullScreen", false);
      },
      fetchOdata: function (EntityName, oExpand, oFilter) {
      
        var setFilter = [],
          setExpand = {
            $format: "json",
          };
        if (oFilter !== false) {
          setFilter = oFilter;
        }
        if (oExpand !== false) {
          setExpand = {
            $expand: oExpand,
            $format: "json",
          };
        }
        console.log(setExpand)
        var that = this;
        return new Promise(function (resolve, reject) {
          that._oDataModel.read("/" + EntityName + "?", {
            filters: setFilter,
            method: "GET",
            urlParameters: setExpand,
            success: (oData) => {
              resolve(oData);
            },
            error: (oError) => {
              reject(oError);
            },
          });
        });
      },

      // onSearch: function () {
      //   console.log(true)
      //   this.oRouter.navTo("RouteDetail", {
      //     layout: fioriLibrary.LayoutType.TwoColumnsMidExpanded,
      //     PO: passPO,
      //   });
      // }

    
   
    });
});