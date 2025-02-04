sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/routing/History",
  "sap/f/library",
  "sap/ui/model/json/JSONModel",
  "sap/m/Label",
  "sap/m/Text",
  "sap/m/Column",
  "zobre/utill/SessionStorageHelper",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "zobre/utill/formatDateInput",
  "zobre/custom/customVariant",
  "sap/ui/comp/smartvariants/PersonalizableInfo",
  "sap/ui/core/Fragment",
  "zobre/utill/functionHelp",
], (Controller, History, fioriLibrary,JSONModel,Label,Text,Column,SessionStorageHelper,Filter,FilterOperator,formatDateInput,customVariant,PersonalizableInfo,Fragment,functionHelp) => {
  "use strict";

  var md_jsmodel = "jsModel";
  return Controller.extend("zobre.controller.List", {

      onInit() {
          this._oDataModel = this.getOwnerComponent().getModel("ZOBRE");
          this.structureList =  this.getOwnerComponent().getModel("structureList"); 
          // this.toolBarList = this.getOwnerComponent().getModel("structureList"); 
          // var dataModel = this.getOwnerComponent().getModel("UsedList");
          console.log(this.structureList.ToolBarList)

      //  var QList = this.getView().setModel(dataModel, "DataModel");
      //  debugger
      //  console.log( this.getView().getModel("DataModel"))
          this.oTable = this.getView().byId("TableList");
          // this.oFilterBar = this.getView().byId("ListFilter");
          this.oFilterBar = this.getView().byId("smartFilterBar");

          // this.oSmartVariantManagement = this.getView().byId("VariantList");

          this.oRouter = this.getOwnerComponent().getRouter();
          this.oRouter.attachRouteMatched(this.onRouteMatched, this);
          this.oRouter.attachBeforeRouteMatched(this.onBeforeRouteMatched, this);
          // dataModel.getData()
          var oModel = new JSONModel({
            QueueList:""
          });
          var JsModel = this.getView().getModel(md_jsmodel);
          if (!JsModel) {
              var oJSONModel = new JSONModel();
              this.getView().setModel(oJSONModel, md_jsmodel);
          }

          // this.getView().setModel(this._oDataModel);
          this.getView().setModel(oModel, "List");
          this.createDialog();

          this._BidingFilter();

          this.applyData = this.applyData.bind(this);
          this.fetchData = this.fetchData.bind(this);
          this.getFiltersWithValues = this.getFiltersWithValues.bind(this);

          this.oFilterBar.registerFetchData(this.fetchData);
          this.oFilterBar.registerApplyData(this.applyData);
          this.oFilterBar.registerGetFiltersWithValues(this.getFiltersWithValues);
          // var oPersInfo = new PersonalizableInfo({
          //   type: "filterBar",
          //   keyName: "persistencyKey",
          //   dataSource: "",
          //   control: this.oFilterBar
          // });
          // this.oSmartVariantManagement.addPersonalizableControl(oPersInfo);
          // this.oSmartVariantManagement.initialise(function () { }, this.oFilterBar,[]);

      },
      
    onBeforeRouteMatched: function (oEvent) {
  

    },
    onRouteMatched: async function (oEvent) {
        this.ViewModel = this.getView().getModel("List");
        // var getOdataQ =   this.fetchOdata("QueueHelpSet",false,[]);
        // getOdataQ.then(function (data) {
        //   console.log(data)
        // }.bind(this))
        //   .catch(function (oError) {
        //     console.error(oError);
        //   });

        var getOdata =   this.fetchOdata("QueueHeaderSet",false,[new sap.ui.model.Filter("QueueDate", FilterOperator.EQ, "20240614"),]);
        getOdata.then(function (data) { 
          if(data.results){
            console.log(data.results)
            // this.getView().setModel(this._oDataModel);
            this.ViewModel.setProperty("/QueueList", data.results);
          }

          this._BidingView();

        }.bind(this))
        .catch(function (oError) {
          console.error(oError);
        });

        console.log(this.getView())
        // this._setBidingForm(sTable1filter);
 
    },
    onValueRequest:async function(oEvent) {   
      var that = this;
              var sInputValue = oEvent.getSource().getValue();
              var sName = oEvent.getSource().mProperties.name;
              var oTableRow = oEvent.getSource().getParent(); // Get the parent of the Input, which is the TableRow
              var oBindingContext = oTableRow.getBindingContext("CreateQueue");
              var vTbId = oTableRow.getId();


              //debugger

              if (oBindingContext) {
                  var path = oBindingContext.getPath();
                  var model = oBindingContext.getModel();
                  var data = model.getProperty(path);
              }
              // var title = "";
              // var vPath_f4 = "";
              // var aCol = [];
              console.log(sName)
              var getValueStru = functionHelp.valueHelpStru(sName);
              console.log(getValueStru)
              // switch (sName) {
              //     case "TransportGrp":
              //         title = "Transportation Group";
              //         vPath_f4 = "/TransGroupHelpSet";
              //         aCol = [{ Label: "Trans. Group", FieldName: "Tragr", Type: "Text", Key: "X", Filter: "X" },
              //         { Label: "Description", FieldName: "Description", Type: "Text", Key: "", Filter: "X" },
              //         ];
              //         break;
              //     case "Department":
              //     case "DepartmentTo":
              //         title = "Department";
              //         vPath_f4 = "/DepartHelpSet";
              //         aCol = [{ Label: "CompanyCode", FieldName: "CompanyCode", Type: "Text", Key: "", DescKey: '', Filter: "X" },
              //         { Label: "Department", FieldName: "Department", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
              //         ];
              //         break;
              //   }


              var oFilters = [];
              var oModel = this.getOwnerComponent().getModel("ZOBRE");
              
              await functionHelp.ValueHelpShow(getValueStru.title, getValueStru.vPath_f4, getValueStru.aCol, oModel, oFilters).then(async function (oData) {
                  // console.log(oData);
                  for (const data_f4 of oData) {
                    console.log(oData)
                      switch (sName) {
                          case "QueueType":
                            oEvent.getSource().setValue(data_f4.QueueType);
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
 
    createDialog: function(){
      var that = this;
      var dataModel = this.getOwnerComponent().getModel("CreateQList");
      var oModel = new JSONModel({
        CreateQueueList:[],
        Header : ""
      });
      console.log( that.structureList)
      // console.log(that.getView().getModel("List"))
      this._CreateQueueDialog = Fragment.load({
        id: this.createId("CreateQueueDialog"),
        name: "zobre.view.fragment.createQueue",
        controller: this,
      }).then(function (oDialog) {
        oDialog.setModel(oModel,"CreateQueue");
        var oForm  = Fragment.byId(that.createId("CreateQueueDialog"),"FormCreateQueue");
        var oTable = Fragment.byId(that.createId("CreateQueueDialog"),"createQueueToolTable");
        var oFormContainer = new sap.ui.layout.form.FormContainer();
          console.log(that.structureList.createQueueForm)
        that.structureList.createQueueForm.forEach(item => {
              // Create label
              var oInput;
              // Create input field based on type
              var oControl  = new sap.m.Input({
                name: item.Name,
              });
              if(item.ValueHelp === true){
                oInput = new sap.m.Input({
                  name: item.Name,
                  showValueHelp : true,
                  valueHelpRequest: that.onValueRequest.bind(that) 
                  });
        
          
              }else{
                switch (item.Type) {
                  case "Date":
                    oInput = new sap.m.DatePicker({
                      name: item.Name
                  });
                      break;
                  case "Time":
                    oInput = new sap.m.TimePicker({
                      name: item.Name,
                          width: "8rem",
                          displayFormat: "HH:mm",
                          valueFormat: "HH:mm:ss"
                      });
                      break;
                  case "LongText":
                    oInput = new sap.m.TextArea({
                      name: item.Name,
                      });
                      break;
                  case "Text":
                        oInput = new sap.m.Input({
                          name: item.Name,
                          });
                       break;
                  default:
                      oControl = new sap.m.Input({
                        name: item.Name,
                      });
              }
              }
         
              console.log(oControl)
             

              var oFormElement = new sap.ui.layout.form.FormElement({
                label: item.Label,
                fields: [oInput]
            });

            oFormContainer.addFormElement(oFormElement);
          
        });
        oForm.addFormContainer(oFormContainer);

        const filteredCilumnData = that.structureList.CreateQueueTable.filter(item => item.Visible === true);

        filteredCilumnData.forEach(item => {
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
              path: "CreateQueue>" + item.Name,
            },
          });
     
          switch (item.Type) {
              case "Date":
               
                  break;
              case "Time":
              
                  break;
              case "ValueHelp":
               
                  break;
              default:
                setTemplate = new sap.m.Input({
                  name:item.Name,
                  text: {
                    path: "CreateQueue>" + item.Name,
                  },
                });
          }
          if(item.valueHelp === true){
            setTemplate.setShowValueHelp(true);
            setTemplate.attachValueHelpRequest(that.onValueRequest.bind(that));
          }else{

          }
          oColumn.setTemplate(setTemplate);
          oTable.addColumn(oColumn);

          oTable.bindAggregation(
            "rows",
            {
              path: "CreateQueue>/CreateQueueList",
            },
            true
          );

      
      
    });

      //   oTable.bindItems({
      //     path: "List>/QueueList",
      //     template: new sap.m.ColumnListItem({
      //         cells: that.structureList.CreateQueueTable.map(function(sItem) {
      //             return new Text({ text: "{QueueModel>" + sItem.Name + "}" });
      //         })
      //     })
      // });

        that.getView().addDependent(oDialog);
        return oDialog;
      });


    },
    onPressCreateQueue: function(oEvent){
      this._CreateQueueDialog.then(
        function (oDialog) {
          this.CreateQueueView = oDialog;
          // oDialog.setModel(oDialogModel);
          oDialog.open();
        }.bind(this)
      );
    },
    _onAddItemQueue : function(){
     var QueueModel = this.CreateQueueView.getModel("CreateQueue");
     var QueueList = QueueModel.getProperty("/CreateQueueList");

     const CreateValues = this.structureList.CreateQueueTable.reduce((acc, item) => {
      let defaultValue;
      switch (item.Type) {
        case "Text":
          defaultValue = "test";
          break;
        case "Decimal":
          defaultValue = 0;
          break;
        case "Date":
          defaultValue = null; // or use new Date() if you need a default date
          break;
        case "Time":
          defaultValue = null; // or a time string like "00:00"
          break;
        default:
          defaultValue = "";
      }
      acc[item.Name] = defaultValue;
      return acc;
    }, {});

     QueueList.push(CreateValues);
     QueueModel.refresh(true)

 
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
    _BidingFilter: function(){
      var that = this;
      var aControlConfigurations = [];

      this.structureList.UsedList.forEach(function (field) {
        if (field.Filter === true) {
          
          var oControl;

          if (field.FilterConfig.FilterType === "Input") {
          //    oControl = new sap.ui.comp.smartfilterbar.ControlConfiguration({
          //     key: field.Name,
          //     visibleInAdvancedArea: true,
          //     customControl: new sap.m.MultiComboBox({
          //         id: field.Name,
          //         name:field.Name,
          //         label:field.Label
          //         // showSelectAll: true
          //     })
          // });

              // oControl = new sap.m.Input({
              //     id: field.Name + "_Input",
              //     name:field.Name,
              //     placeholder: "Enter " + field.Label
              // });
          
          } else if (field.FilterConfig.FilterType === "ComboBox") {
      
           if(field.FilterConfig.customControl === true ){
            oControl = new sap.ui.comp.smartfilterbar.ControlConfiguration({
              key: field.Name,
              visibleInAdvancedArea: true,
              label:field.Label,
              name:field.Name,
              customControl:  new sap.m.MultiComboBox({
                id: field.Name + "_ComboBox",
                name:field.Name,
                
                // showSelectAll: true
              })  
           });
           }else{
            oControl = new sap.ui.comp.smartfilterbar.ControlConfiguration({
              key: field.Name,
              visibleInAdvancedArea: true,
              // label:field.Label,
              // name:field.Name,
        
           });

           }

              // oControl = 
              // new sap.m.ComboBox({
              //     id: field.Name + "_ComboBox",
              //     name:field.Name,
             
              // });
          } else if (field.FilterConfig.FilterType === "Select") {
            
              // oControl = new sap.m.Select({
              //     id: field.Name + "_Select",
              //     name:field.Name,
              // });
          } else if (field.FilterConfig.FilterType === "Date") {
            oControl = new sap.ui.comp.smartfilterbar.ControlConfiguration({
              key: field.Name,
              visibleInAdvancedArea: true,
              label:field.Label,
              name:field.Name,
              customControl: new sap.m.DynamicDateRange({
                  id: field.Name + "_DynamicDate",
                  // name:field.Name,
                  // Label:field.Label,
                  standardOptions:["DATE","TODAY","YESTERDAY","TOMORROW","DATERANGE","THISWEEK","LASTWEEK","NEXTWEEK","THISMONTH","LASTMONTH","NEXTMONTH","THISYEAR","LASTYEAR","NEXTYEAR"],
                  change: that.onSelectionChange.bind(that),
                  // showSelectAll: true
              })
          });

            // oControl = new sap.m.DynamicDateRange({
            //     id: field.Name + "_DynamicDate",
            //     required:true,
            //     name:field.Name,
            //     standardOptions:["DATE","TODAY","YESTERDAY","TOMORROW","DATERANGE","THISWEEK","LASTWEEK","NEXTWEEK","THISMONTH","LASTMONTH","NEXTMONTH","THISYEAR","LASTYEAR","NEXTYEAR"],
            //     change: that.onSelectionChange.bind(that)
            
            // });

        }
        if(oControl){
          aControlConfigurations.push(oControl)
        //   var oFilterItem = new sap.ui.comp.filterbar.FilterGroupItem({
        //     groupName:  "MainGoup", // Group name, change if needed
        //     name: field.Name,
        //     label: field.Label,
        //     visibleInFilterBar:field.FilterConfig.visibleInFilterBar,
        //     control: oControl
        // });

        // that.oFilterBar.addFilterGroupItem(oFilterItem);
        }

        }
    });

    aControlConfigurations.forEach(function (oConfig) {
      that.oFilterBar.addControlConfiguration(oConfig);
  });

    // this.oFilterBar.rerender();
    },
    _BidingView: function (){
      this._setBidingForm();

    },
    _setBidingForm: function () {
      this.oTable.removeAllColumns();
      var getColumns = this.createTable("Column");
      Object.entries(getColumns).forEach(([key, value]) => {
        this.oTable.addColumn(value);
      });
      var getRows = this.createTable("Row");
      this.oTable.bindAggregation("items", {
        path: "List>/QueueList",
        template: new sap.m.ColumnListItem({
          type: "Navigation",
          press: this.onRowPress.bind(this),
          cells: getRows,
        }),
      });

    },
    createTable: function (sType) {
      // var result = tableFormat.findColName(this._TypeId);
      var column = [];
      var row = [];
      var setColumn;
      var setRow;
      console.log(this.structureList)
      // const filteredArray = this.structureList.UsedList.filter((obj) => obj.visible === true);

      Object.entries(this.structureList.UsedList).forEach(([key, value]) => {
        setColumn = new Column({
          header: new Text({
            text: value.Label,
          }),
          demandPopin: true,
          popinDisplay: "Inline",
          minScreenWidth: "Tablet",
          visible: value.Visible,
          importance: value.TableConfig.Importance,
          hAlign: value.TableConfig.hAlign,
        });
  
        column.push(setColumn);
        if(value.TableConfig.RowType === "Text"){
           setRow = new Text({
            text: {
              path: "List>" + value.Name,
            },
          });
        }else if(value.TableConfig.RowType ===  "Date"){
          setRow = new Text({
            text: {
              path: "List>" + value.Name,
              type: "sap.ui.model.odata.type.Date",
              constraints:{ displayFormat: 'Date' }
            },
          });

        }else if(value.TableConfig.RowType === "Time"){
          setRow = new Text({
            text: {
              path: "List>" + value.Name,
              type: "sap.ui.model.odata.type.Time",
              constraints:{ displayFormat: 'Time' }
            },
          });

        }
        row.push(setRow);
      });
      if (sType === "Column") {
        return column;
      } else if (sType === "Row") {

        return row;
      }
    },
    onRowPress: function (oEvent) {
      var oModel = this.getView().getModel("List");
      var oCell = oEvent.getSource().getBindingContext("List");
      var PO, sDate, ComponentTemp, setOrigin;
      console.log(oCell.getProperty("Queue"))
      SessionStorageHelper.setItem("DetialObject", oCell.getObject());
      this.oRouter.navTo("RouteDetail", {
        layout: fioriLibrary.LayoutType.TwoColumnsMidExpanded,
        PO: oCell.getProperty("Queue"),
      });
    },

    onSearch: function () {
      var aTableFilters = this.oFilterBar.getFilterGroupItems().reduce(function (aResult, oFilterGroupItem) {
        var oControl = oFilterGroupItem.getControl(),aFilters = "";
        if(oControl.getName() === "QueueDate"){
          var setDateObj = { operator: "", values: [] };
          if(oControl.getValue()){
            if (oControl.getValue().operator == "DATERANGE" || oControl.getValue().operator == "DATE") {
              setDateObj.operator = oControl.getValue().operator;
              setDateObj.values = oControl.getValue().values;
            } else {
              var getDate = formatDateInput.calculateDateRanges(new Date());
              setDateObj.operator = oControl.getValue().operator;
              setDateObj.values = getDate[oControl.getValue().operator];
            }
            if (setDateObj.values.length > 1) {
              aFilters = new Filter({
                path: oFilterGroupItem.getName(),
                operator: FilterOperator.BT,
                value1: formatDateInput.DateFormat2(setDateObj.values[0]),
                value2: formatDateInput.DateFormat2(setDateObj.values[1]),
              });
            } else {
              aFilters = new Filter({
                path: oFilterGroupItem.getName(),
                operator: FilterOperator.EQ,
                value1: formatDateInput.DateFormat2(setDateObj.values[0]),
              });
            }
          }
       

          aResult.push(aFilters)
        }
        //   aSelectedKeys = oControl.getSelectedKeys(),
        //   aFilters = aSelectedKeys.map(function (sSelectedKey) {
        //     return new Filter({
        //       path: oFilterGroupItem.getName(),
        //       operator: FilterOperator.Contains,
        //       value1: sSelectedKey
        //     });
        //   });

        // if (aSelectedKeys.length > 0) {
        //   aResult.push(new Filter({
        //     filters: aFilters,
        //     and: false
        //   }));
        // }

        return aResult;
      }, []);
      if(aTableFilters){
        this.oTable.getBinding("items").filter(aTableFilters);

      }
      // var oFilterBar = this.getView().byId("dynamicFilterBar");
      // var filterData = this.oFilterBar.getFilterData(); // Get entered values
      // console.log(filterData)
      // this.oRouter.navTo("RouteDetail", {
      //   layout: fioriLibrary.LayoutType.TwoColumnsMidExpanded,
      //   PO: "TEST",
      // });
    },
    _onTableUpate: function (event) {
      var getlistTitle = this.getView().byId("listTitle");

      // var setText;
      // if (this._TypeId == "01") {
      //   setText = "Production Order List";
      // } else if (this._TypeId == "02") {
      //   setText = "Flushing Data List";
      // }

      const count = event.getParameter("total");
      getlistTitle.setText("Queue List" + "(" + count + ")");
    },
    onFilterChange: function () {
      // if(this.oSmartVariantManagement.getSelectionKey() === "*standard*"){

      // }else{
      //   this.oSmartVariantManagement.currentVariantSetModified(true);

      // }
    },
    onSelectionChange: function (oEvent) {
      // if(this.oSmartVariantManagement.getSelectionKey() === "*standard*"){

      // }else{
      //   this.oSmartVariantManagement.currentVariantSetModified(true);

      // }
      // this.oFilterBar.fireFilterChange(oEvent);
    },
    fetchData: function () {
      
      var aData = this.oFilterBar.getAllFilterItems().reduce(function (aResult, oFilterItem) {
        if (oFilterItem.getName() === "QueueDate") {


          aResult.push({
            groupName: oFilterItem.getGroupName(),
            fieldName: oFilterItem.getName(),
            fieldData: oFilterItem.getControl().getValue()
          });
        } else if (oFilterItem.getName() === "Plant") {
          aResult.push({
            groupName: oFilterItem.getGroupName(),
            fieldName: oFilterItem.getName(),
            fieldData: oFilterItem.getControl().getValue()
          });
        } else if (oFilterItem.getName() === "WorkCenter") {
          var aTokens = oFilterItem.getControl().getTokens().map(function (oToken) {
            return { key: oToken.getKey(), text: oToken.getText() };
          });
          aResult.push({
            groupName: oFilterItem.getGroupName(),
            fieldName: oFilterItem.getName(),
            fieldData: aTokens
          });
          // 
        } else if (oFilterItem.getControl().getSelectedKeys && oFilterItem.getControl().getSelectedKeys()) {
          aResult.push({
            groupName: oFilterItem.getGroupName(),
            fieldName: oFilterItem.getName(),
            fieldData: oFilterItem.getControl().getSelectedKeys()
          });

        }


        
        return aResult;
      }, []);
      console.log(aData)
      return aData;
    },
    applyData: function (aData) {
        console.log(aData)
      aData.forEach(function (oDataObject) {
        
        var oControl = this.oFilterBar.determineControlByName(oDataObject.fieldName, oDataObject.groupName);
        if (oDataObject.fieldName === "QueueDate") {
          var SetDate;
          if (oDataObject.fieldData.values.length === 2) {
            SetDate = {
              operator: oDataObject.fieldData.operator, values: [new Date(oDataObject.fieldData.values[0]),
              new Date(oDataObject.fieldData.values[1])]
            };
          } else {
            SetDate = { operator: oDataObject.fieldData.operator, values: [new Date(oDataObject.fieldData.values[0])] };
          }
          oControl.setValue(SetDate);

        } else if (oDataObject.fieldName === "Plant") {
          
          oControl.setValue(oDataObject.fieldData);
        } else if (oDataObject.fieldName === "WorkCenter") {
          
          oControl.removeAllTokens();
          oDataObject.fieldData.forEach(function (oTokenData) {
            var oToken = new sap.m.Token({ key: oTokenData.text, text: oTokenData.text });
            oControl.addToken(oToken);
          });
          // oControl.setTokens(oDataObject.fieldData);

        } else if (oControl.getSelectedKeys && oControl.getSelectedKeys()) {
          oControl.setSelectedKeys(oDataObject.fieldData);


        }
      }, this);
    },

    getFiltersWithValues: function () {
      var aFiltersWithValue = this.oFilterBar.getFilterGroupItems().reduce(function (aResult, oFilterGroupItem) {
        var oControl = oFilterGroupItem.getControl();
          console.log(oControl)
        
        if (oControl.getName() === "QueueDate") {
          aResult.push(oFilterGroupItem);
        } else if (oControl.getName() === "Plant") {
          aResult.push(oFilterGroupItem);
          // aResult.push(oFilterGroupItem);
        } else if (oControl.getName() === "WorkCenter") {
          aResult.push(oFilterGroupItem);
          // aResult.push(oFilterGroupItem);
          
        } else if (oControl && oControl.getSelectedKeys && oControl.getSelectedKeys().length > 0) {
          aResult.push(oFilterGroupItem);
        }

        return aResult;
      }, []);
      console.log(aFiltersWithValue)
      return aFiltersWithValue;
    },

    _onCancelCreate: function (oEvent) {
      // var oDialog = this.getView().byId("mainDialog");
      this.CreateQueueView.close();
    },
    onAfterVariantLoad:function () {
      var oData, oCustomFieldData;

      if (this.oFilterBar) {
          oData = this.oFilterBar.getFilterData();
          oCustomFieldData = oData["_CUSTOM"];
          console.log(oCustomFieldData)
          if (oCustomFieldData) {
              // this.delidate.setValue(oCustomFieldData.MyOwnFilter_QDate);
              // this.mcob_DocType.setSelectedKeys(oCustomFieldData.MyOwnFilter_Doctype);
              // this._oCustomSelect.setSelectedKey(oCustomFieldData.MyOwnRatingIndicator);
              // this._oCustomSwitch.setState(oCustomFieldData.MyOwnSwitch);
              // this.getView().getModel(md_jsmodel).setProperty("/p13nSetting", oCustomFieldData.tableSetting);
              // this.setSetting_Table(oCustomFieldData.tableSetting.columns, oCustomFieldData.tableSetting.group, oCustomFieldData.tableSetting.sort);
          }
      }
  },
  onBeforeVariantFetch: function (oEvent) {
    this._updateCustomFilter();
  },
  _updateCustomFilter: function () {
    if (this.oFilterBar) {
        var oData = this.oFilterBar.getFilterData();
        if (oData) {
          console.log(oData)
            oData._CUSTOM = {
                // MyOwnFilter_QDate: this.delidate.getValue(),
                // MyOwnFilter_Doctype: this.mcob_DocType.getSelectedKeys(),
                // tableSetting: this.getView().getModel(md_jsmodel).getProperty("/p13nSetting")
            };
        }
        this.oFilterBar.setFilterData(oData, true);
    }

},


 
  });
});