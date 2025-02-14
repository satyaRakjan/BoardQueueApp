sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History",
    "sap/f/library",
    "zobre/utill/SessionStorageHelper",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/FilterOperator",
    "zobre/utill/functionHelp",
    "sap/ui/model/Filter",
    "sap/m/MessageBox",
], (Controller, History, fioriLibrary,SessionStorageHelper,JSONModel,FilterOperator,functionHelp,Filter,MessageBox) => {
    "use strict";
    var sResponsivePaddingClasses = "sapUiResponsivePadding--header sapUiResponsivePadding--content sapUiResponsivePadding--footer";
    return Controller.extend("zobre.controller.Detail", {
        onInit() {
            this._oDataModel = this.getOwnerComponent().getModel("ZOBRE");
            this.structureList =  this.getOwnerComponent().getModel("structureList");
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oRouter.getRoute("RouteDetail").attachPatternMatched(this.onRouteMatched, this);
            this.oTable = this.getView().byId("detailTable");
            this.headerForm = this.getView().byId("DetailForm");


            this.ViewBtn = this.getView().byId("ViewBtn");
            this.EditBtn = this.getView().byId("EditBtn");
            this.UndoBtn = this.getView().byId("UndoBtn");
            this.SaveBtn = this.getView().byId("SaveBtn");
            var oBtn = new JSONModel({
              fullScreen: true,
              exitFullScreen: false,
              close: true,
            });
            this.getView().setModel(oBtn, "buttons");

            var oModel = new JSONModel({
              Detail: "",
              EditData:"",
              ItemList:[],
              EditList:[],
            })
            this.getView().setModel(oModel, "Detail");
        },
        
      onBeforeRouteMatched: function (oEvent) {
     
      },
      onRouteMatched: function (oEvent) {
        this.oFCL = this.getView().getParent().getParent();
        this.oButtons = this.getView().getModel("buttons");
        this.ViewModel = this.getView().getModel("Detail");
      
        var dataModel = this.getOwnerComponent().getModel("CreateQList");
        
        this.refreshView();



      },
      refreshView:function(){
        var oStoredUser = SessionStorageHelper.getItem("DetialObject");
        this.ViewModel.setProperty("/Detail", oStoredUser);
        this.ViewModel.setProperty("/EditData", {...oStoredUser});

        this.ViewBtn.setVisible(false);
        this.EditBtn.setVisible(true);
        this.UndoBtn.setVisible(false);
        this.SaveBtn.setVisible(false);
        this.bidingForm("View");
        this.bidingTable("View");
        
        var filter = [new sap.ui.model.Filter("Queue", FilterOperator.EQ, oStoredUser.Queue)]
        var getOdata =   this.fetchOdata("QueueHeaderSet","NavItem",filter);
        getOdata.then(function (data) { 
          if(data.results){
            this.ViewModel.setProperty("/Detail", data.results[0]);
            this.ViewModel.setProperty("/EditData", {...data.results[0]});
            let copiedArray = JSON.parse(JSON.stringify(data.results[0].NavItem.results));
            console.log(data.results[0])

            this.ViewModel.setProperty("/ItemList", data.results[0].NavItem.results);
            this.ViewModel.setProperty("/EditList", copiedArray);
          }


        }.bind(this))
        .catch(function (oError) {
          console.error(oError);
        });

      },
      bidingForm:function(sType){
        this.headerForm.removeAllContent();
        let QeueuType = this.ViewModel.getProperty("/Detail/QueueType");
        var filteredColumnData = this.structureList.DetailHeader;
        var that = this;

        if(QeueuType === "1"){
          filteredColumnData = filteredColumnData.map(item => 
            item.Name === "Supplier" ? { ...item, Visible: false } : item
          );
        
        }else if(QeueuType === "2"){
          filteredColumnData = filteredColumnData.map(item => 
            item.Name === "Customer" ? { ...item, Visible: false } : item
          );

        }
        let getColumnData = filteredColumnData.filter(item => item.Visible === true);

        getColumnData.forEach(function (oItem) {
          var oControl;
          var oView;
          var oEdit;
          var oLabel = new sap.m.Label({ text: oItem.Label, design: "Bold" });
          switch (oItem.Type) {
            case "String":
              oView = new sap.m.Text({ text: { path:"Detail>/Detail/"+ oItem.Path } });
              oEdit = new sap.m.Input({ 
                name:oItem.Path,
                value: { path:"Detail>/EditData/"+ oItem.Path } });
                break;
            case "Date":
              oView = new sap.m.Text({
                    text: { 
                        path:"Detail>/Detail/"+ oItem.Path , 
                        type: "sap.ui.model.odata.type.Date", 
                        constraints: { displayFormat: "Date" } 
                    }
                });
                oEdit = new sap.m.DatePicker({ 
                  name:oItem.Path,
                  value: { path:"Detail>/EditData/"+ oItem.Path } ,valueFormat:"yyyy-MM-dd"});
                break;
            case "Time":
              oView = new sap.m.Text({
                    text: { 
                      path: "Detail>/Detail/" + oItem.Path,
                      type: "sap.ui.model.odata.type.Time",
                      constraints:{ displayFormat: 'Time' }
                   
                    },
                    displayFormat: "HH:mm:ss",
                    valueFormat: "HH:mm:ss"
                });
                oEdit = new sap.m.TimePicker({ 
                    name:oItem.Path,
                    value:{ path:"Detail>/EditData/"+ oItem.Path ,
                    type: "sap.ui.model.odata.type.Time"},
                    valueFormat: "HH:mm:ss",
                    displayFormat: "HH:mm:ss",
                  
                });
                break;
            default:
              oView = new sap.m.Text({ text: { path:"Detail>/Detail/"+ oItem.Path } }); // Default case
               oEdit = new sap.m.Input({ value: { path:"Detail>/EditData/"+ oItem.Path }
                ,name:oItem.Path });
              }
          if(sType === "View"){
            oControl = oView;
          }else if(sType === "Edit"){
            if(oItem.valueHelp === true){
              oEdit.setShowValueHelp(true);
              oEdit.attachValueHelpRequest(that.onValueRequest.bind(that));
            }
            oControl = oEdit;
          }

          that.headerForm.addContent(oLabel);
          that.headerForm.addContent(oControl);
      });
  
        
      },
      bidingTable: function(sType){
        var that = this;
        that.oTable.removeAllColumns();
        const filteredColumnData = that.structureList.CreateQueueTable.filter(item => item.Visible === true);
        filteredColumnData.forEach(item => {
          var setTemplate,viewTemplate,editTemplate;

          var  oColumn = new sap.ui.table.Column({
            label: item.Label,
            width:item.width
          });
          // var setTemplate =  new sap.m.Text({
          //   text: {
          //     path: "Detail>" + item.Name,
          //   },
          // });
          switch (item.Type) {
              case "Date":
               
                  break;
              case "Time":
              
                  break;
              case "ValueHelp":
               
                  break;
              default:
                viewTemplate = new sap.m.Text({
                  text: {
                    path: "Detail>" + item.Name,
                  },
                  name:item.Name,
                });

                editTemplate = new sap.m.Input({
                  value: {
                    path: "Detail>" + item.Name,
                  },
                  name:item.Name,
                });
               
          }

          if(sType === "View"){
            setTemplate = viewTemplate;
          }else if(sType === "Edit"){
            setTemplate = editTemplate;
            if(item.valueHelp === true){
              editTemplate.setShowValueHelp(true);
              editTemplate.attachValueHelpRequest(that.onValueRequest.bind(that));
            }
          }

          oColumn.setTemplate(setTemplate);
          that.oTable.addColumn(oColumn);

          
      
      
      
        });

        if(sType === "View"){
          that.oTable.bindAggregation(
            "rows",
            {
              path: "Detail>/ItemList",
            },
            true
          );
        }else if(sType === "Edit"){
          that.oTable.bindAggregation(
            "rows",
            {
              path: "Detail>/EditList",
            },
            true
          );
        }

      


      },
      onValueRequest:async function(oEvent) {   
        var that = this;
                var sInputValue = oEvent.getSource().getValue();
                var sName = oEvent.getSource().mProperties.name;
                var oTableRow = oEvent.getSource().getParent(); // Get the parent of the Input, which is the TableRow
                var oBindingContext = oTableRow.getBindingContext("Detail");
                var vTbId = oTableRow.getId();
  
              console.log(oBindingContext)
                if (oBindingContext) {
                    var path = oBindingContext.getPath();
                    var model = oBindingContext.getModel();
                    var data = model.getProperty(path);
                    console.log(data)
  
                }
               
                var getValueStru = functionHelp.valueHelpStru(sName);
             
  
                console.log(sName)
                var oFilters = [];
                switch (sName) {
                  case "BaseUnit":
                    // if ((data.Plant != "" || data.Plant != null ) && (data.Sloc != "" || data.Sloc != null )) {
                    oFilters.push(new Filter("Material", FilterOperator.EQ, data.Material));
                    // }
        
                    break;
        
                  default:
                    break;
                }
                var oModel = this.getOwnerComponent().getModel("ZOBRE");
                
                await functionHelp.ValueHelpShow(getValueStru.title, getValueStru.vPath_f4, getValueStru.aCol, oModel, oFilters).then(async function (oData) {
                    // console.log(oData);
                    for (const data_f4 of oData) {
                      console.log(oData)
                        switch (sName) {
                          case "BaseUnit":
                            oEvent.getSource().setValue(data_f4.UoM);
                            break;
                           case "CompanyCode":
                            oEvent.getSource().setValue(data_f4.CompanyCode);
                            break;
                            case "Shipcond":
                              oEvent.getSource().setValue(data_f4.ShipCond);
                             break;
                             case "Plant":
                              oEvent.getSource().setValue(data_f4.Plant);
                             break;
                            case "Supplier":
                              oEvent.getSource().setValue(data_f4.Supplier);
                              break;
                            case "Customer":
                              oEvent.getSource().setValue(data_f4.Customer);
                              break;
                            case "QueueType":
                              oEvent.getSource().setValue(data_f4.QueueType);
                              break;
                            case "Material":
                                oEvent.getSource().setValue(data_f4.Material);
                              break;
  
                            case "Department":
                            case "DepartmentTo":
                                oEvent.getSource().setValue(data_f4.Department);
                                break;
    
  
                            default:
                                break;
                        }
                        //await get_capacity(data);
                        // model.setProperty(path, data);
                    }
  
                });
      },
      onEditPress: function(oEvent){
        let oControl = oEvent.getSource();
        let getName = oControl.getText();
        var that = this;
        
          console.log(getName)

        switch (getName) {
          case "View":
            this.ViewBtn.setVisible(false);
            this.EditBtn.setVisible(true);
            this.UndoBtn.setVisible(false);
            this.SaveBtn.setVisible(false);
            this.bidingForm(getName);
            this.bidingTable(getName);

            
              break;
          case "Edit":
            this.ViewBtn.setVisible(true);
            this.EditBtn.setVisible(false);
            this.UndoBtn.setVisible(true);
            this.SaveBtn.setVisible(true);
            this.bidingForm(getName);
            this.bidingTable(getName);

              break;
  
          case "Undo":

         
          this.ViewModel.setProperty("/EditData", {...this.ViewModel.getProperty("/Detail")});
          // this.ViewModel.setProperty("/ItemList", data.results[0].NavItem.results);
          let copiedArray = JSON.parse(JSON.stringify(this.ViewModel.getProperty("/ItemList")));
          this.ViewModel.setProperty("/EditList", copiedArray);
         
              break;
           case "Save":
            let getHeader = {...this.ViewModel.getProperty("/EditData")};
            let getList =  JSON.parse(JSON.stringify(this.ViewModel.getProperty("/EditList")));
            getHeader["NavItem"] = getList
            console.log(getHeader)
            // var HeaderStruc = this.structureList.CreateQueueForm;
            // var ItemsStruc = this.structureList.CreateQueueTable;
            
            // let getMapValue = functionHelp.mapValue(this.oTable,this.headerForm);
            // console.log(getMapValue)
            if(getHeader){
              MessageBox.confirm("คุณแน่ใจที่จะแก้ไขรายการนี้ ?", {
                title: "Confirm",
                actions: [sap.m.MessageBox.Action.OK, sap.m.MessageBox.Action.CLOSE],
                onClose: function (sAction) {
                    if (sAction === "OK") {
                      var PostDB = that.createOdata("QueueHeaderSet", getHeader);
                      PostDB.then(function (data) {
                        console.log(data)
                         MessageBox.success("แก้ไขสำเร็จ");
                         that.refreshView();
                      }.bind(this)
                      ).catch(function (oError) { 
                          MessageBox.error("Error"); 
                            console.log(oError)
                      });
                    } else {
                    }
                },
                emphasizedAction: "OK",
                styleClass: sResponsivePaddingClasses,
                dependentOn: this.getView()
            });

     
            }            
              break;
  
          default:
              sap.m.MessageToast.show("Unknown action!");
              break;
      }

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
        this.oButtons.setProperty("/fullScreen", true);
        this.oButtons.setProperty("/exitFullScreen", false);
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

      createOdata: function (EntityName, oVal) {
        var that = this;
        var result ;
      
  
  
        return new Promise(function (resolve, reject) {
          that._oDataModel.create("/" + EntityName, oVal, {
            success: (oData, response) => {
              console.log(response)
              if (response) {
                // if (response.headers["sap-message"]) {
                //   msg = JSON.parse(response.headers["sap-message"]);
                // }
              }
              // result = { val: oData, msg: msg };
              resolve(oData);
            },
            error: (oError, response) => {
              // if (response) {
              //   msg = JSON.parse(response.headers["sap-message"]);
              // }
              // result = { val: oError, msg: msg };
  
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