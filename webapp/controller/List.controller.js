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
  "sap/m/MessageBox",
  "sap/ui/export/Spreadsheet",
  "sap/ui/export/library",
], (Controller, History, fioriLibrary, JSONModel, Label, Text, Column, SessionStorageHelper, Filter, FilterOperator, formatDateInput, customVariant, PersonalizableInfo, Fragment, functionHelp, MessageBox, Spreadsheet, exportLibrary) => {
  "use strict";
  var sResponsivePaddingClasses = "sapUiResponsivePadding--header sapUiResponsivePadding--content sapUiResponsivePadding--footer";
  var md_jsmodel = "jsModel";

  // var oLink = new sap.m.Link({
  // 	text: "Show more information",
  // 	href: navigator.clipboard.writeText("test"),
  // 	target: "_blank"
  // });
  // "<p><strong>This can happen if:</strong></p>" +
  // 				"<ul>" +
  // 				"<li>You are not connected to the internet</li>" +
  // 				"<li>a backend component is not <em>available</em></li>" +
  // 				"<li>or an underlying system is down</li>" +
  // 				"</ul>" +
  // 				"<p>Get more help <a href='//www.sap.com' target='_top'>here</a>."

  var oMessageTemplate = new sap.m.MessageItem({
    type: '{List>type}',
    title: '{List>title}',
    description: '{List>description}',
    subtitle: '{List>subtitle}',
    counter: '{List>counter}',
    groupName: '{List>group}',
    // link: ""
  });

  return Controller.extend("zobre.controller.List", {

    onInit: function() {
      this._oDataModel = this.getOwnerComponent().getModel("ZOBRE");
      this.structureList = this.getOwnerComponent().getModel("structureList");
      var that = this;

      this.oTable = this.getView().byId("TableList");
      this.oFilterBar = this.getView().byId("smartFilterBar");
      // this.ViewBtn = this.getView().byId("ListViewBtn");
      // this.DeleteBtn = this.getView().byId("ListDeleteBtn");

       this._BidingFilter();

      this.createDialog();

      this.oRouter = this.getOwnerComponent().getRouter();
      this.oRouter.attachRouteMatched(this.onRouteMatched, this);
      this.oRouter.attachBeforeRouteMatched(this.onBeforeRouteMatched, this);

      var JsModel = this.getView().getModel(md_jsmodel);
      if (!JsModel) {
        var oJSONModel = new JSONModel();
        this.getView().setModel(oJSONModel, md_jsmodel);
      }

      var oModel = new JSONModel({
        QueueList: "",
        MessageList: [],
      });
      this.getView().setModel(oModel, "List");
      this._BidingView();
      this.refreshModel([],[]);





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
     onAfterRendering: function () {
      // const oSmartFilterBar = this.byId("smartFilterBar");
      // const oSmartVariantManagement = oSmartFilterBar.getVariantManagement();
      // const sSelectedKey = oSmartVariantManagement.getSelectionKey();
      // console.log(sSelectedKey)
      // if(sSelectedKey === "*standard*" || sSelectedKey === "") {
      //   console.log(this.oFilterBar)
        
      //   debugger
        
      //   const oControlConfig = this.oFilterBar._aFields;
      //   if(oControlConfig && oControlConfig.length > 0) {
      //     console.log("Control Config:", oControlConfig);
      //     const aQueueDateItems = oControlConfig.find(function(item) {
      //     return item.fieldName === "QueueDate";
      //   });
      //     if(aQueueDateItems){
      //       console.log(aQueueDateItems)
      //     } 
      //   }
   
      // } 



    },
    

    onBeforeRouteMatched: function (oEvent) {




    },
    onRouteMatched: async function (oEvent) {
      // var oModel = new JSONModel({
      //   QueueList:""
      // });
      // this.getView().setModel(oModel, "List");
      // this._BidingView();
      // this.refreshModel([])

      // this._setBidingForm(sTable1filter);

    },
    refreshModel: function (sFilter,bFilter) {

      this.ViewModel = this.getView().getModel("List");


      // var getOdataQ =   this.fetchOdata("QueueHelpSet",false,[]);
      // getOdataQ.then(function (data) {
      //   console.log(data)
      // }.bind(this))
      //   .catch(function (oError) {
      //     console.error(oError);
      //   });
      // 20250205
      //20240614
      // [new sap.ui.model.Filter("QueueDate", FilterOperator.EQ, "20240614"),]
      if (sFilter.length > 0) {
        var getOdata = this.fetchOdata("QueueHeaderSet", false, sFilter);
        getOdata.then(function (data) {
          if (data.results) {
            console.log(data.results)
            // this.getView().setModel(this._oDataModel);
            this.ViewModel.setProperty("/QueueList", data.results);
            this.ViewModel.refresh(true);
            this._setBidingForm(bFilter);
              

                      // TableList
            //  oTable.getBinding("items").filter(sfilter);

            // TableList
          }


        }.bind(this))
          .catch(function (oError) {
            console.error(oError);
          });

      }




    },
    onValueRequest: async function (oEvent) {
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
        console.log(path)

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
      let getQeueuType = that.QueueModel.getProperty("/Header/Data/QueueType");
      let getInspecType = that.QueueModel.getProperty("/Header/InspecType");
      let getSupplier = that.QueueModel.getProperty("/Header/Data/Supplier");
      let getCustomer = that.QueueModel.getProperty("/Header/Data/Supplier");
      switch (sName) {
        case "Material":
        case "PurDoc":
        case "PurItem":

          if (getQeueuType === "1") {
            if (getSupplier && getSupplier.length > 0) {
              oFilters.push(new Filter("Supplier", FilterOperator.EQ, getSupplier));
            }
          } else if (getQeueuType === "2") {
            if (getCustomer && getCustomer.length > 0) {
              oFilters.push(new Filter("Supplier", FilterOperator.EQ, getCustomer));
            }
          }

          // if(getInspecType && getInspecType.length > 0){
          //   oFilters.push(new Filter("InspecType", FilterOperator.EQ, getInspecType));
          // }


          break;
        case "BaseUnit":

          oFilters.push(new Filter("Material", FilterOperator.EQ, data.Data.Material));

          break;
        case "DepartFrom":
        case "DepartTo":
          oFilters.push(new Filter("CompanyCode", FilterOperator.EQ, that.QueueModel.getProperty("/Header/CompanyCode")));
          break;
        case "InspecType":
          if (getInspecType && getInspecType.length > 0) {
            oFilters.push(new Filter("InspecType", FilterOperator.EQ, getInspecType));
          }
          break;

        case "Supplier":
          if (getSupplier && getSupplier.length > 0) {
            oFilters.push(new Filter("Supplier", FilterOperator.EQ, getSupplier));
          }
          break;
        case "Customer":
          if (getInspecType && getInspecType.length > 0) {
            oFilters.push(new Filter("InspecType", FilterOperator.EQ, getInspecType));
          }
          break;




        default:
          break;
      }

      console.log(oFilters)
      var oModel = this.getOwnerComponent().getModel("ZOBRE");

      await functionHelp.ValueHelpShow(getValueStru.title, getValueStru.vPath_f4, getValueStru.aCol, oModel, oFilters).then(async function (oData) {
        // console.log(oData);
        for (const data_f4 of oData) {
          console.log(data_f4)
          console.log(sName)
          switch (sName) {
            case "BaseUnit":
              oEvent.getSource().setValue(data_f4.UoM);
              break;
            case "CompanyCode":
              that.QueueModel.setProperty("/Header/CompanyName", data_f4.CompanyName);
              that.QueueModel.setProperty("/Header/Data/DepartFrom", "");
              that.QueueModel.setProperty("/Header/Data/DepartTo", "");
              oEvent.getSource().setValue(data_f4.CompanyCode);
              break;
            case "Shipcond":
              that.QueueModel.setProperty("/Header/ShipcondDesc", data_f4.Description);
              oEvent.getSource().setValue(data_f4.ShipCond);
              break;
            case "Plant":
              that.QueueModel.setProperty("/Header/PlantName", data_f4.Name);
              oEvent.getSource().setValue(data_f4.Plant);
              break;
            case "Supplier":
              that.QueueModel.setProperty("/Header/SupplierName", data_f4.Name);
              oEvent.getSource().setValue(data_f4.Supplier);
              break;
            case "Customer":
              that.QueueModel.setProperty("/Header/CustomerName", data_f4.Name);
              oEvent.getSource().setValue(data_f4.Customer);
              break;
            case "QueueType":
              that.QueueModel.setProperty("/Header/QueueTypeDesc", data_f4.Description);

              if (data_f4.QueueType === "1") {
                that.QueueModel.setProperty("/Header/Data/Customer", "");
                that.QueueModel.setProperty("/Header/CustomerName", "");

              } else if (data_f4.QueueType === "2") {
                that.QueueModel.setProperty("/Header/Data/Supplier", "");
                that.QueueModel.setProperty("/Header/SupplierName", "");

              }
              // that.QueueModel
              oEvent.getSource().setValue(data_f4.QueueType);
              break;
            case "Material":
              // console.log(oEvent.getSource())
              // console.log(data_f4.Description)
              // that.QueueModel.setProperty("/Header/InspecType",data_f4.InspecType);
              // that.QueueModel.setProperty("/Header/InspecTypeDes",data_f4.InspecTypeDes);
              // that.QueueModel.setProperty("/Header/Data/DepartFrom",data_f4.Department);
              if (path) {
                // that.QueueModel.setProperty(path+"/InspecType",data_f4.Department)
                // that.QueueModel.setProperty(path+"/InspecTypeDes",data_f4.Description)
                that.QueueModel.setProperty(path + "/InspecType", data_f4.InspecType);
                that.QueueModel.setProperty(path + "/InspecTypeDes", data_f4.InspecTypeDes);

                that.QueueModel.setProperty(path + "/DepartFrom", data_f4.Department)
                that.QueueModel.setProperty(path + "/MaterialDes", data_f4.Description)
                that.QueueModel.setProperty(path + "/ActionCodeDes", data_f4.ActionCodeDes)
                that.QueueModel.setProperty(path + "/WasteNo", data_f4.WasteNo)
                that.QueueModel.setProperty(path + "/MatGroupDes", data_f4.MatGroupDes)
                if (getQeueuType === "1") {
                  that.QueueModel.setProperty("/Header/Data/Supplier", data_f4.Supplier);
                  // that.QueueModel.setProperty("/Header/SupplierName",data_f4.Name);
                  oEvent.getSource().setValue(data_f4.Supplier);
                } else if (getQeueuType === "2") {
                  that.QueueModel.setProperty("/Header/Data/Customer", data_f4.Supplier);

                  // that.QueueModel.setProperty("/Header/CustomerName",data_f4.Name);

                }

                if (getInspecType && getInspecType.length > 0) {
                  oFilters.push(new Filter("InspecType", FilterOperator.EQ, getInspecType));

                }

              }




              oEvent.getSource().setValue(data_f4.Material);
              break;

            case "DepartFrom":
              if (path) {
                that.QueueModel.setProperty(path + "/DepartFrom", data_f4.Department)

              }

              // that.QueueModel.setProperty("/Header/Data/DepartFrom",data_f4.Department);
              // oEvent.getSource().setValue(data_f4.Department);
              break;
            case "DepartTo":
              if (path) {
                that.QueueModel.setProperty(path + "/DepartTo", data_f4.Department)

              }
              // that.QueueModel.setProperty("/Header/Data/DepartTo",data_f4.Department);
              // that.QueueModel.setProperty("/Header/SupplierName","");
              // oEvent.getSource().setValue(data_f4.Department);
              break;
            case "InspecType":
              if (path) {
                that.QueueModel.setProperty(path + "/InspecType", data_f4.InspecType);
                that.QueueModel.setProperty(path + "/InspecTypeDes", data_f4.Description);
              }
              // that.QueueModel.setProperty("/Header/InspecType",data_f4.InspecType);
              // that.QueueModel.setProperty("/Header/InspecTypeDes",data_f4.Description);

              break;
            case "Driver":
              // that.QueueModel.setProperty("/Header/CompanyName",data_f4.CompanyName);
              that.QueueModel.setProperty("/Header/Data/Driver", data_f4.NameFirst);
              break;
            case "DriverHelp":
              that.QueueModel.setProperty("/Header/Data/DriverHelp", data_f4.PSPCard);

              break;
            case "PurDoc":
            case "PurItem":
              console.log(path)
              console.log(data_f4)
              if (path) {
                console.log(getQeueuType)
                if (getQeueuType === "1") {
                  that.QueueModel.setProperty("/Header/Data/Supplier", data_f4.Supplier);
                  // that.QueueModel.setProperty("/Header/SupplierName",data_f4.Name);
                  oEvent.getSource().setValue(data_f4.Supplier);
                } else if (getQeueuType === "2") {

                  that.QueueModel.setProperty("/Header/Data/Customer", data_f4.Supplier);

                  // that.QueueModel.setProperty("/Header/CustomerName",data_f4.Name);

                }

                that.QueueModel.setProperty(path + "/Data/BaseUnit", data_f4.BaseUnit);
                that.QueueModel.setProperty(path + "/Data/Quantity", data_f4.Quantity);
                that.QueueModel.setProperty(path + "/Data/PurDoc", data_f4.PO);
                that.QueueModel.setProperty(path + "/Data/PurItem", data_f4.POItem);
                that.QueueModel.setProperty(path + "/MaterialDes", data_f4.MaterialDesc)
                that.QueueModel.setProperty(path + "/Data/Material", data_f4.Material)
                // that.QueueModel.setProperty(path+"/ActionCodeDes",data_f4.ActionCodeDes)
                // that.QueueModel.setProperty(path+"/WasteNo",data_f4.WasteNo)
                // that.QueueModel.setProperty(path+"/MatGroupDes",data_f4.MatGroupDes)
              }
              //  break;

              //   if(path){
              //     that.QueueModel.setProperty(path+"/InspecType",data_f4.InspecType);
              //     that.QueueModel.setProperty(path+"/InspecTypeDes",data_f4.Description);
              //   }                
              break;


            default:
              break;

          }
          that.QueueModel.refresh(true);

          //await get_capacity(data);
          // model.setProperty(path, data);
        }

      });
    },

    createDialog: function () {
      var that = this;
      //   const  CreateQueueForm = that.structureList.CreateQueueForm.filter(item => item.Visible === true);
      //   const getDefaultValue = (type) => {
      //     switch (type) {
      //         case "String": return "";
      //         case "Decimal": return "0";
      //         case "Boolean": return false;
      //         case "Time": return {ms:0,__edmType:"Edm.Time"};
      //         default: return null; // Default case for unknown types
      //     }
      // };

      //     var HeaderProperty = that.structureList.CreateQueueForm.reduce((acc, field) => {
      //         acc[field.Name] = getDefaultValue(field.Type);
      //         return acc;
      //     }, {});

      //   var oModel = new JSONModel({
      //     CreateQueueList:[],
      //     Header : HeaderProperty
      //   });
      //   console.log( that.structureList)
      // console.log(that.getView().getModel("List"))
      this._CreateQueueDialog = Fragment.load({
        id: this.createId("CreateQueueDialog"),
        name: "zobre.view.fragment.createQueue",
        controller: this,
      }).then(function (oDialog) {
        // oDialog.setModel(oModel,"CreateQueue");



        that.getView().addDependent(oDialog);
        return oDialog;
      });


    },
    formatEnable: function (sType) {
      let getListItem = this.QueueModel.getProperty("/CreateQueueList");
      let enabled = true;
      //  console.log(getListItem[0].Data.Material)
      //  that.QueueModel.setProperty(path+"/MaterialDes",data_f4.Description)
      if (Array.isArray(getListItem) && getListItem.length > 0) {
        var oData = getListItem[0].Data; // Access the "Data" object of the first item
        console.log(oData)
        console.log(sType)
        // && sType.length > 0
        console.log(oData.Material)
        if (oData.Material.length > 0) {
          enabled = false;

        }
      }

      return enabled;
    },
    formatVisible: function (sType, sName) {

      var setVisible = false;
      if (sType === "1" && sName === "Supplier") {

        setVisible = true;
        // this._CreateQueueDialog.getModel("CreateQueue").setProperty("/CreateQueue>/Header/Customer", " ");
      } else if (sType === "2" && sName === "Customer") {
        setVisible = true;
        // this._CreateQueueDialog.setProperty("/CreateQueue>/Header/Supplier", " ");
      } else {
        setVisible = false;
      }
      return setVisible;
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
    onExport: function (oEvent) {
      let aExportCols = [];
      let oModel = [...this.ViewModel.getProperty("/QueueList")] // Replace with your model path
      const aExportData = oModel.map(oItem => {
        return {
          Status: oItem.Status,
          Queue: oItem.Queue,
          QueueDate: oItem.QueueDate,
          QueueTime: this.formatEdmTimeToString(oItem.QueueTime),
          QueueTimeTo: this.formatEdmTimeToString(oItem.QueueTimeTo), // Edm.Time field
          Supplier: oItem.Supplier,
          SupplierName: oItem.SupplierName,
          InspecType: oItem.InspecType,
          InspecTypeDes: oItem.InspecTypeDes,
          ActionCode: oItem.ActionCode,
          ActionCodeDes: oItem.ActionCodeDes,
          MaterialDesc: oItem.MaterialDesc,
          Qty: oItem.Qty,
          Unit: oItem.Unit,
          Remark: oItem.Data.Remark,
        };
      });
      console.log(aExportData)
      Object.entries(this.structureList.UsedList).forEach(([key, value]) => {
        if (value.Visible === true) {
          let setObje = {
            label: value.Label, // adjust based on your data model
            property: value.Name, // adjust based on your data model
            type: this.mapExportType(value.TableConfig.RowType)
          } // adjust based on your data model
          if (value.TableConfig.RowType === "Time") {
            setObje["edmType"] = sap.ui.export.EdmType.Time;

          }

          if (value.TableConfig.RowType === "Date") {
            setObje["inputFormat"] = "yyyyMMdd";
            setObje["valueFormat"] = "yyyy-MM-dd";
            setObje["utc"] = true;

          }



          aExportCols.push(setObje);
        }

      })

      if (oModel && oModel.length > 0) {
        var oSettings = {
          workbook: {
            columns: aExportCols
          },
          dataSource: aExportData,
          fileName: "CreateQueue.xlsx"
        };

        var oSheet = new Spreadsheet(oSettings);
        oSheet.build()
          .then(() => {
            sap.m.MessageToast.show("Export done!");
          })
          .catch((err) => {
            console.error("Export error", err);
          });
      }


    },

    onDeleteQueue: async function (oEvent) {
      let getItemSelects = this.oTable.getSelectedItems();
      let QueueList = [];
      let MessageList = [];
      var that = this;
      if (getItemSelects.length > 0) {
        MessageBox.confirm("คุณแน่ใจที่จะลบ Queue นี้ ?", {
          title: "Confirm",
          actions: [sap.m.MessageBox.Action.OK, sap.m.MessageBox.Action.CLOSE],
          onClose: async function (sAction) {
            if (sAction === "OK") {
              that.oTable.setBusy(true);

              getItemSelects.forEach(item => {
                let getObject = item.getBindingContext("List").getObject();
                let PostConfirm = that.createOdata("UnConfirmQueueSet", { Queue: getObject.Queue });
                QueueList.push(PostConfirm);
              });

              try {
                let results = await Promise.all(QueueList);
                console.log("All OData calls completed successfully:", results);
                results.forEach(item => {
                  let message = {
                    type: that.mapMessageType(item["Return"].Type),
                    title: "Queue " + item.Queue,
                    description: item["Return"].Message,
                    subtitle: item["Return"].Message,
                    group: "CompanyCode " + item.CompanyCode
                  };

                  MessageList.push(message);

                });

                that.ViewModel.setProperty("/MessageList", MessageList);
                that.getFilterBarValue();
                that.oTable.setBusy(false);
              } catch (error) {
                that.oTable.setBusy(false);
                console.error("At least one OData call failed:", error);
                that.ViewModel.setProperty("/MessageList", []);
              }


            } else {


            }
          },
          emphasizedAction: "OK",
          styleClass: sResponsivePaddingClasses,
          dependentOn: this.getView()
        });







      } else {

      }

    },
    onPressConfirmQueue: async function (oEvent) {
      let getItemSelects = this.oTable.getSelectedItems();
      let QueueList = [];
      let MessageList = [];
      var that = this;
      if (getItemSelects.length > 0) {
        MessageBox.confirm("คุณแน่ใจที่จะ Confirm Queue นี้ ?", {
          title: "Confirm",
          actions: [sap.m.MessageBox.Action.OK, sap.m.MessageBox.Action.CLOSE],
          onClose: async function (sAction) {
            if (sAction === "OK") {
              that.oTable.setBusy(true);

              getItemSelects.forEach(item => {
                let getObject = item.getBindingContext("List").getObject();
                let PostConfirm = that.createOdata("ConfirmQueueSet", { Queue: getObject.Queue, CompanyCode: getObject.CompanyCode });
                QueueList.push(PostConfirm);
              });

              try {
                let results = await Promise.all(QueueList);
                console.log("All OData calls completed successfully:", results);
                results.forEach(item => {
                  let message = {
                    type: that.mapMessageType(item["Return"].Type),
                    title: "Queue " + item.Queue,
                    description: item["Return"].Message,
                    subtitle: item["Return"].Message,
                    group: "CompanyCode " + item.CompanyCode
                  };

                  MessageList.push(message);

                });

                that.ViewModel.setProperty("/MessageList", MessageList);

                that.oTable.setBusy(false);
                that.getFilterBarValue();
              } catch (error) {
                that.oTable.setBusy(false);
                console.error("At least one OData call failed:", error);
                that.ViewModel.setProperty("/MessageList", []);
              }


            } else {


            }
          },
          emphasizedAction: "OK",
          styleClass: sResponsivePaddingClasses,
          dependentOn: this.getView()
        });







      } else {

      }

      // oEvent
    },
    formatEdmTimeToString: function (oEdmTime) {
      const ms = oEdmTime?.ms || 0;
      const totalSeconds = ms / 1000;
      const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
      const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
      const seconds = String(Math.floor(totalSeconds % 60)).padStart(2, '0');
      return `${hours}:${minutes}:${seconds}`;
    },
    mapMessageType: function (sapType) {
      const typeMap = {
        "S": "Success",
        "E": "Error",
        "W": "Warning",
        "I": "Information"
      };
      return typeMap[sapType] || "None"; // Default to 'None' if unknown type
    },
    mapExportType: function (sapType) {
      const EdmType = exportLibrary.EdmType;
      const typeMap = {
        "Text": EdmType.Text,
        "Date": "date",
        "Number": EdmType.Number,
        "Boolean": EdmType.Boolean,
        // "Time":  EdmType.Time
      };
      return typeMap[sapType] || EdmType.Text; // Default to 'None' if unknown type
    },
    onPressCreateQueue: function (oEvent) {
      const getDefaultValue = (type) => {
        switch (type) {
          case "String": return "";
          case "Decimal": return "0";
          case "Boolean": return false;
          case "Time": return { ms: 0, __edmType: "Edm.Time" };
          default: return null; // Default case for unknown types
        }
      };

      var HeaderProperty = this.structureList.QueueHeader.reduce((acc, field) => {
        acc[field.Name] = getDefaultValue(field.Type);
        return acc;
      }, {});

      HeaderProperty["CompanyCode"] = "1117";





      var HeaderData = this.structureList.HeaderData.reduce((acc, field) => {
        acc[field.Name] = getDefaultValue(field.Type);
        return acc;
      }, {});
      HeaderProperty["Data"] = HeaderData;
      HeaderProperty["Data"]["QueueType"] = "1";
      HeaderProperty["Data"]["Plant"] = "R002";
      HeaderProperty["Data"]["Shipcond"] = "CD";
      console.log(HeaderProperty)
      var oModel = new JSONModel({
        CreateQueueList: [],
        Header: HeaderProperty
      });
      var that = this;
      // CreateQueueData CreateQueueForm
      const CreateQueueForm = that.structureList.QueueForm.filter(item => item.Visible === true);

      this._CreateQueueDialog.then(
        function (oDialog) {
          this.CreateQueueView = oDialog;
          oDialog.setModel(oModel, "CreateQueue");
          this.QueueModel = this.CreateQueueView.getModel("CreateQueue");
          var oForm = Fragment.byId(that.createId("CreateQueueDialog"), "FormCreateQueue");
          var oTable = Fragment.byId(that.createId("CreateQueueDialog"), "createQueueToolTable");
          var oFormContainer = new sap.ui.layout.form.FormContainer();
          oForm.removeAllFormContainers();
          oTable.removeAllColumns();
          CreateQueueForm.forEach(item => {

            var setVisible = true;
            var setPath;
            if (item.Data === true) {
              setPath = "CreateQueue>/Header/Data/" + item.Name;
            } else if (item.Data === false) {
              setPath = "CreateQueue>/Header/" + item.Name;
            }

            var oInput = new sap.m.Input({
              value: { path: setPath },
              name: item.Name,
            });

            switch (item.ValueHelp) {
              case true:
                switch (item.Name) {


                  case "Supplier":
                  case "Customer":
                    oInput = new sap.m.Input({
                      value: { path: setPath },
                      name: item.Name,
                      showValueHelp: true,
                      valueHelpOnly: true,
                      valueHelpRequest: that.onValueRequest.bind(that),
                      showClearIcon: true,
                      enabled: {
                        parts: [{ path: "CreateQueue>/Header/InspecType" }],
                        formatter: that.formatEnable.bind(that)
                      }
                    });

                    setVisible = {
                      parts: [{ path: "CreateQueue>/Header/Data/QueueType" }, { value: item.Name }],
                      formatter: that.formatVisible.bind(that)
                    }
                    break;
                  case "QueueType":
                    oInput = new sap.m.Input({
                      value: { path: setPath },
                      valueLiveUpdate: true,
                      name: item.Name,
                      showValueHelp: true,
                      showValueHelp: true,
                      valueHelpOnly: true,
                      valueHelpRequest: that.onValueRequest.bind(that),
                      showClearIcon: true,
                      enabled: {
                        parts: [{ path: "CreateQueue>/Header/InspecType" }],
                        formatter: that.formatEnable.bind(that)
                      }
                    });


                    break;
                  case "InspecType":
                    oInput = new sap.m.Input({
                      value: { path: setPath },
                      valueLiveUpdate: true,
                      name: item.Name,
                      showValueHelp: true,
                      showValueHelp: true,
                      valueHelpOnly: true,
                      valueHelpRequest: that.onValueRequest.bind(that),
                      showClearIcon: true,
                      enabled: {
                        parts: [{ path: "CreateQueue>/Header/InspecType" }],
                        formatter: that.formatEnable.bind(that)
                      }
                    });


                    break;
                  case "Driver":
                    oInput = new sap.m.Input({
                      value: { path: setPath },
                      valueLiveUpdate: true,
                      name: item.Name,
                      showValueHelp: true,
                      valueHelpOnly: false,
                      valueHelpRequest: that.onValueRequest.bind(that),
                      showClearIcon: true,

                    });


                    break;
                  default:
                    oInput = new sap.m.Input({
                      value: { path: setPath },
                      name: item.Name,
                      showValueHelp: true,
                      showValueHelp: true,
                      valueHelpOnly: true,
                      enabled: item.Edited,
                      valueHelpRequest: that.onValueRequest.bind(that),
                      showClearIcon: true
                    });
                }
                break;
              case false:
                switch (item.Field) {
                  case "Date":
                    oInput = new sap.m.DatePicker({
                      value: { path: setPath },
                      name: item.Name,
                      valueFormat: "yyyy-MM-dd"
                    });
                    break;
                  case "Time":
                    oInput = new sap.m.TimePicker({
                      value: {
                        path: setPath,
                        type: "sap.ui.model.odata.type.Time",
                        constraints: { displayFormat: 'Time' }
                      },
                      name: item.Name,
                      width: "8rem",
                      displayFormat: "HH:mm:ss",
                      valueFormat: "HH:mm:ss"
                    });
                    break;
                  case "LongText":
                    oInput = new sap.m.TextArea({
                      name: item.Name,
                      value: { path: setPath }
                    });
                    break;
                  case "Text":
                    oInput = new sap.m.Input({
                      name: item.Name,
                      value: { path: setPath }
                    });
                    break;
                  default:
                    oInput = new sap.m.Input({
                      name: item.Name,
                      value: { path: setPath }
                    });
                }
                break;
            }
            if (item.Description !== false) {
              oInput.bindProperty("description", {
                path: "CreateQueue>/Header/" + item.Description
              });
              // oInput.setDescription({path:"CreateQueue>/Header/"+ item.Description}) 


            }



            var oFormElement = new sap.ui.layout.form.FormElement({
              visible: setVisible,
              label: item.Label,
              fields: [oInput]
            });

            oFormElement.getLabelControl().setRequired(item.require)


            oFormContainer.addFormElement(oFormElement);

          });
          oForm.addFormContainer(oFormContainer);

          const filteredColumnData = that.structureList.QueueTable.filter(item => item.Visible === true);

          filteredColumnData.forEach(item => {
            // Create label

            // Create input field based on type
            var oColumn = new sap.ui.table.Column({
              label: item.Label,
              width: item.width

            });
            var setTemplate = new sap.m.Text({
              value: {
                path: "CreateQueue>Data/" + item.Name,
              },
              // valueLiveUpdate:true
            });
            var setPath;
            if (item.Data === true) {
              setPath = "CreateQueue>Data/" + item.Name;
            } else if (item.Data === false) {
              // if(item.Data === true){
              //   setPath = "CreateQueue>/Header/Data/"+ item.Name;
              // }else if(item.Data === false){
              //   setPath = "CreateQueue>/Header/"+ item.Name;
              // }
              setPath = "CreateQueue>" + item.Name;
            }
            switch (item.Type) {
              case "Date":

                break;
              case "Time":

                break;
              case "ValueHelp":

                break;
              default:
                setTemplate = new sap.m.Input({
                  name: item.Name,
                  value: {
                    path: setPath,
                  },
                  enabled: item.Edited,
                  valueLiveUpdate: true
                });
            }
            if (item.valueHelp === true) {
              setTemplate.setShowValueHelp(true);
              setTemplate.attachValueHelpRequest(that.onValueRequest.bind(that));
              // handleValueHelp
            } else {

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

            oTable.setRowActionTemplate(
              new sap.ui.table.RowAction({
                items: [
                  new sap.ui.table.RowActionItem({
                    type: "Delete",
                    visible: true,
                    press: this.DeleteListItem.bind(this),
                  }),
                ],
              })
            );



          });

          // oDialog.setModel(oDialogModel);
          oDialog.open();
        }.bind(this)
      );
    },
    DeleteListItem: function (oEvent) {
      let ListItems = this.QueueModel.getProperty("/CreateQueueList");
      const oRow = oEvent.getParameter("row");
      const oItem = oEvent.getParameter("item");
      let getpath = oRow.getBindingContext("CreateQueue").getPath();
      let getIndex = oRow.getIndex();

      ListItems.splice(getIndex, 1); // Remove the first item (index 0)
      console.log(ListItems)
      // Update the model with the modified array
      this.QueueModel.setProperty("/CreateQueueList", ListItems);
      this.QueueModel.refresh(true);
      // this.QueueModel.setProperty(getpath, undefined)
      //   this.QueueModel.remove(getpath, {
      //     success: function() {
      //         sap.m.MessageToast.show("Entry removed successfully!");
      //     },
      //     error: function() {
      //         sap.m.MessageToast.show("Failed to remove entry.");
      //     }
      // });

      // console.log(oEvent.getBindingContext("CreateQueue"))
      // var oRowContext = oEvent.getSource().getParent().getParent().getBindingContext();
      // var sPath = oRowContext.getPath();
      // var iIndex = parseInt(sPath.split("/").pop()); // Extract index
      console.log(getIndex)
      console.log(oItem)
    },
    _onCreateQueue: function (oEvent) {
      // CreateQueueModel
      var Header = this.QueueModel.getProperty("/Header");
      let ListItems = this.QueueModel.getProperty("/CreateQueueList");
      let HeaderProperty = { ...Header };
      HeaderProperty["NavItem"] = ListItems;

      var oForm = Fragment.byId(this.createId("CreateQueueDialog"), "FormCreateQueue");
      var oTable = Fragment.byId(this.createId("CreateQueueDialog"), "createQueueToolTable");
      var that = this;
      var checkValidate = [];
      var checkPath = [];
      oForm.getFormContainers()[0].getFormElements().forEach(function (oElement) {

        var getField = oElement.getFields()[0];

        if (oElement.getLabelControl().getRequired() === true) {
          switch (getField.getName()) {
            case "Supplier":
              if (Header.Data.QueueType === "1") {
                if (getField.getValue().length > 0) {
                  getField.setValueState("None")
                  checkValidate.push(true)
                  checkPath.push(getField)

                } else {
                  checkValidate.push(false)
                  checkPath.push(getField)
                  getField.setValueState("Error")
                }
              } else {
                getField.setValueState("None")
                checkValidate.push(true)
                checkPath.push(getField)
              }

              break;
            case "Customer":
              if (Header.Data.QueueType === "2") {
                if (getField.getValue().length > 0) {
                  getField.setValueState("None")
                  checkValidate.push(true)
                  checkPath.push(getField)

                } else {
                  checkValidate.push(false)
                  getField.setValueState("Error")
                  checkPath.push(getField)
                }
              } else {
                getField.setValueState("None")
                checkValidate.push(true)
                checkPath.push(getField)
              }

              break;
            default:
              if (getField.getValue().length > 0) {
                getField.setValueState("None")
                checkValidate.push(true)
                checkPath.push(getField)

              } else {
                checkValidate.push(false)
                getField.setValueState("Error")
                checkPath.push(getField)
              }
          }







        } else {

        }
      })

      oTable.getRows().forEach(function (oElement) {

        var getBiding = oElement.getBindingContext("CreateQueue");
        if (getBiding) {
          // const filteredColumnData = that.structureList.QueueTable.filter(item => item.Visible === true);

          oElement.getCells().forEach(function (oCell) {

            let getCellbiding = oCell.getBindingInfo("value").parts[0].path;
            let splitPath = getCellbiding.split("/").pop();
            let filteredColumnData = that.structureList.QueueTable.find(item => item.Name === splitPath);

            if (filteredColumnData) {
              if (filteredColumnData.require === true) {
                if (oCell.getValue().length > 0) {
                  oCell.setValueState("None");
                  checkValidate.push(true);



                } else {
                  oCell.setValueState("Error");
                  checkValidate.push(false);
                }
              }

            }



          })

        }
      })
      console.log(checkValidate)
      console.log(HeaderProperty)
      if (ListItems.length > 0) {
        let allTrue = checkValidate.every(value => value === true);
        console.log(allTrue)
        // true
        if (allTrue === true) {
          this.CreateQueueView.close();
          let MessageList = [];
          var PostDB = this.createOdata("QueueHeaderSet", HeaderProperty);
          PostDB.then(function (data) {
            console.log(data)
            let getDataMessage = data["NavItem"]["results"];
            if (getDataMessage && getDataMessage.length > 0) {
              getDataMessage.forEach(item => {
                let message = {
                  type: that.mapMessageType("S"),
                  title: "Queue " + item.Queue,
                  description: "Material " + item["Data"].Material + " จำนวน " + item["Data"].Quantity + " " + item["Data"].BaseUnit + " สร้าง Queue สำเร็จ",
                  subtitle: "สร้าง Queue สำเร็จ ",
                  group: "Material " + item["Data"].Material,
                };
                MessageList.push(message);
              });
            }


            // });

            that.ViewModel.setProperty("/MessageList", MessageList);

            //   MessageBox.success("หมายเลขคิว " + data.Queue, {
            //     title: "สร้างคิวสำเร็จ",
            //     actions: ["Copy to Clipboard", sap.m.MessageBox.Action.CLOSE],
            //     onClose: function (sAction) {
            //         if (sAction === "Copy to Clipboard") {
            //            navigator.clipboard.writeText(data.Queue);
            //             sap.m.MessageToast.show("Copied the text: "+data.Queue);
            //         } else {
            //         }
            //     },
            //     emphasizedAction: "Copy to Clipboard",
            //     styleClass: sResponsivePaddingClasses,
            //     dependentOn: this.getView()
            // });
            this.CreateQueueView.close();
            this.getFilterBarValue();
          }.bind(this)
          ).catch(function (oError) {
            MessageBox.error("Error");
            console.log(oError)
          });
        }
      } else {
        MessageBox.error("โปรดทำการเพิ่มรายการ Item ก่อน");

      }



    },
    _onAddItemQueue: function () {
      let getQeueuType = this.QueueModel.getProperty("/Header/Data/QueueType");
      if (getQeueuType && getQeueuType.length > 0) {
        var QueueList = this.QueueModel.getProperty("/CreateQueueList");


        const getDefaultValue = (type) => {
          switch (type) {
            case "String": return "";
            case "Decimal": return "0";
            case "Boolean": return false;
            case "Time": return { ms: 0, __edmType: "Edm.Time" };
            default: return null; // Default case for unknown types
          }
        };



        var QueueData = this.structureList.CreateQueueList.reduce((acc, field) => {
          acc[field.Name] = getDefaultValue(field.Type);
          return acc;
        }, {});
        var QueueHeader = this.structureList.QueueItem.reduce((acc, field) => {
          acc[field.Name] = getDefaultValue(field.Type);
          return acc;
        }, {});

        QueueHeader["Data"] = QueueData;

        console.log(QueueHeader)
        QueueList.push(QueueHeader);
        this.QueueModel.refresh(true)

      } else {
        MessageBox.warning("โปรดเลือก Queue Type ก่อน");
      }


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
    createOdata: async function (EntityName, oVal) {
      var that = this;
      var result;



      return await new Promise(function (resolve, reject) {
        that._oDataModel.create("/" + EntityName, oVal, {
          success: (oData, response) => {
            console.log(response)
            console.log(oData)
            if (response) {

            }
            resolve(oData);
          },
          error: (oError, response) => {
            reject(oError);
          },
        });
      });
    },

    _BidingFilter: function () {
      var that = this;
      var aControlConfigurations = [];

      this.structureList.UsedList.forEach(function (field) {
        if (field.Filter === true) {

          var oControl;

          switch (field.FilterConfig.FilterType) {
            case "Input":
              // Handle Input case if needed
              break;


            case "ComboBox":
              if (field.FilterConfig.customControl === false) {
                console.log(field.Name)
                oControl = new sap.ui.comp.smartfilterbar.ControlConfiguration({
                  key: field.Name,
                  visibleInAdvancedArea: true,
                  name: field.Name
                });

                if (field.Name === "Status") {


                }

              } else if (field.FilterConfig.customControl === true) {
                oControl = new sap.ui.comp.smartfilterbar.ControlConfiguration({
                  key: field.Name,
                  visibleInAdvancedArea: true,
                  label: field.Label,
                  name: field.Name,
                  customControl: new sap.m.MultiComboBox({
                    id: field.Name + "_ComboBox",
                    name: field.Name
                    // showSelectAll: true
                  })
                });
              }
              break;
            case "Time":
              console.log(field.Name)
              oControl = new sap.ui.comp.smartfilterbar.ControlConfiguration({
                key: field.Name,
                visibleInAdvancedArea: true,
                label: field.Label,
                name: field.Name,
                customControl: new sap.m.TimePicker({
                  id: field.Name + "_DynamicTime",
                  name: field.Name,
                })
              });
              // Handle Input case if needed
              break;
            case "Select":
              // Handle Select case if needed
              break;

            case "Date":
              oControl = new sap.ui.comp.smartfilterbar.ControlConfiguration({
                key: field.Name,
                visibleInAdvancedArea: true,
                label: field.Label,
                name: field.Name,
                customControl: new sap.m.DynamicDateRange({
                  id: field.Name + "_DynamicDate",
                  name: field.Name,
                  // value: { operator: "DATE", values: [new Date()] },
                  standardOptions: [
                    "DATE", "TODAY", "YESTERDAY", "TOMORROW", "DATERANGE",
                    "THISWEEK", "LASTWEEK", "NEXTWEEK", "THISMONTH",
                    "LASTMONTH", "NEXTMONTH", "THISYEAR", "LASTYEAR", "NEXTYEAR"
                  ],
                  change: that.onSelectionDateChange.bind(that)
                  // showSelectAll: true
                })
              });

              // if (field.Name === "QueueDate") {
              // }
              break;

            default:
              oControl = new sap.ui.comp.smartfilterbar.ControlConfiguration({
                key: field.Name,
                visibleInAdvancedArea: true,
                name: field.Name
              });
              break;
          }
          if (oControl) {
            aControlConfigurations.push(oControl)

          }

        }
      });

      aControlConfigurations.forEach(function (oConfig) {
        that.oFilterBar.addControlConfiguration(oConfig);


   


      });

      // this.oFilterBar.rerender();
    },
    _BidingView: function () {

      this._setBidingForm([]);

    },
    _setBidingForm: function (bFilter) {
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

      let oBinding = this.oTable.getBinding("items");
      if (oBinding) {
        let oSorter = new sap.ui.model.Sorter("VehicleName", false, function (oContext) {
          return {
            key: oContext.getProperty("VehicleName"),
            text: "Vehicle Name: " + oContext.getProperty("VehicleName")
          };
        });

        oBinding.sort(oSorter);
      }
      this.oTable.getBinding("items").filter(bFilter);


    },
    createTable: function (sType) {
      // var result = tableFormat.findColName(this._TypeId);
      var column = [];
      var row = [];
      var setColumn;
      var setRow;

      Object.entries(this.structureList.UsedList).forEach(([key, value]) => {
        setColumn = new Column({
          header: new Text({
            text: value.Label,
            name: value.Name,
          }),
          demandPopin: true,
          popinDisplay: "Inline",
          minScreenWidth: "Tablet",
          visible: value.Visible,
          importance: value.TableConfig.Importance,
          hAlign: value.TableConfig.hAlign,
          width: value.TableConfig.width,
          name: value.Name,
        });
        var setPath;
        if (value.TableConfig.Data === true) {
          setPath = "List>Data/" + value.Name;

        } else if (value.TableConfig.Data === false) {
          setPath = "List>" + value.Name;

        }

        switch (value.TableConfig.RowType) {


          case "Status":

            setRow = new sap.m.ObjectStatus({
              // visible: vVisible,
              state: {
                path: "List>StatusColor",
                formatter: function (value) {
                  // console.log(value)
                  // Return a ValueState based on your industry-specific status
                  switch (value) {
                    case "01":
                      return "Information";  // Blue
                    case "02":
                      return "Success";      // Orange
                    case "03":
                      return "Warning";        // Red or use custom style instead
                    case "04":
                      return "Error";        // Red or use custom style instead
                    case "05":
                      return "Indication08";        // Red or use custom style instead
                    default:
                      return "None";
                  }
                }
              },
              icon: {
                path: "List>StatusColor",
                formatter: function (value) {
                  // console.log(value)
                  // Return a ValueState based on your industry-specific status
                  switch (value) {
                    case "01":
                      return "sap-icon://information";  // Blue
                    case "02":
                      return "sap-icon://sys-enter-2";      // Orange
                    case "03":
                      return "sap-icon://alert";        // Red or use custom style instead
                    case "04":
                      return "sap-icon://sys-cancel";        // Red or use custom style instead
                    case "05":
                      return "sap-icon://process";        // Red or use custom style instead
                    default:
                      return "";
                  }
                }
              },
              text: {
                path: setPath,
              },
              // class: "customStatusColor",
              // icon: vIcon,

            });

            // setRow.addStyleClass("customStatusColor");

            break;
          case "Text":
            setRow = new Text({
              text: {
                path: setPath,
              },
            });
            break;

          case "Date":
            setRow = new Text({
              text: {
                path: setPath,
                type: "sap.ui.model.odata.type.Date",
                constraints: { displayFormat: "Date" },
              },
            });
            break;

          case "Time":
            setRow = new Text({
              text: {
                path: setPath,
                type: "sap.ui.model.odata.type.Time",
                constraints: { displayFormat: "Time" },
              },
            });
            break;

          default:
            setRow = new Text({
              text: {
                path: setPath,
              },
            });
        }
        column.push(setColumn);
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
    getFilterBarValue: function () {
      var aTableFilters = this.oFilterBar.getFilterGroupItems().reduce(function ([aResult,bResult], oFilterGroupItem) {
        let oControl = oFilterGroupItem.getControl(), aFilters ,sFilters ,aSelectedKeys;
        console.log(oControl)
        console.log(oControl.getName())
        if (oControl._getFieldViewMetadata && oControl._getFieldViewMetadata()) {
          if (oControl.getTokens && oControl.getTokens()) {
            oControl.getTokens().forEach(function (object) {

              aFilters = new Filter({
                path: oFilterGroupItem.getName(),
                operator: FilterOperator.EQ,
                value1: object.getText(),
              });
              aResult.push(aFilters);
            });
          }


        }
        if (oControl.getName() === "QueueDate") {
          console.log(oControl.getValue())

          var setDateObj = { operator: "", values: [] };
          if (oControl.getValue()) {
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
                value1: formatDateInput.DateFormat(setDateObj.values[0]),
                value2: formatDateInput.DateFormat(setDateObj.values[1]),
              });
            } else {
              console.log(setDateObj.values[0])
              aFilters = new Filter({
                path: oFilterGroupItem.getName(),
                operator: FilterOperator.EQ,
                value1: formatDateInput.DateFormat(setDateObj.values[0]),
              });
            }
          }


          aResult.push(aFilters)
        }else if(oControl.getName() === "QueueTime" || oControl.getName() === "QueueTimeTo"){
             if( oControl.getValue &&  oControl.getValue()){
                 aSelectedKeys = oControl.getValue();
                let GetTimeFormat = functionHelp.FormatTime12hToMs(aSelectedKeys);
                aFilters = new Filter({
                  path: oFilterGroupItem.getName()+"/ms",
                  operator: FilterOperator.EQ,
                  value1: GetTimeFormat.ms,
                });

                bResult.push(aFilters);
             }
             

        } else if (oControl.getSelectedKeys && oControl.getSelectedKeys()) {
              aSelectedKeys = oControl.getSelectedKeys();
              aSelectedKeys.map(function (sSelectedKey) {
                aFilters = new Filter({
                  path: oFilterGroupItem.getName(),
                  operator: FilterOperator.EQ,
                  value1: sSelectedKey,
                });
                aResult.push(aFilters);
              });
          }


        return [aResult,bResult];
      }, [[],[]]);
      if (aTableFilters) {
        let filteredArray = aTableFilters.filter(item => item != null);

        this.refreshModel(filteredArray[0],filteredArray[1]);

      }

    },
    onSearch: function () {
      this.getFilterBarValue();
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
    onSelectionDateChange: function (oEvent) {
      // if(oEvent.getSource().getValue().operator === "TODAY")
      // console.log(oEvent.getSource().getValue())
      // if(this.oSmartVariantManagement.getSelectionKey() === "*standard*"){

      // }else{
      //   this.oSmartVariantManagement.currentVariantSetModified(true);

      // }
      // this.oFilterBar.fireFilterChange(oEvent);
    },
    fetchData: function () {
        var aData = this.oFilterBar.getAllFilterItems().reduce(function (aResult, oFilterItem) {

                    aResult.push({
                        groupName: oFilterItem.getGroupName(),
                        fieldName: oFilterItem.getName(),
                        fieldData: oFilterItem.getControl().getSelectedKeys()
                    });

                    return aResult;
                }, []);
                console.log(aData)
                return aData;
    },
    applyData: function (aData) {
            aData.forEach(function (oDataObject) {
                    var oControl = this.oFilterBar.determineControlByName(oDataObject.fieldName, oDataObject.groupName);
                    oControl.setSelectedKeys(oDataObject.fieldData);
                }, this);
    },

    getFiltersWithValues: function () {
             var aFiltersWithValue = this.oFilterBar.getFilterGroupItems().reduce(function (aResult, oFilterGroupItem) {
                    var oControl = oFilterGroupItem.getControl();

                    // if (oControl && oControl.getSelectedKeys && oControl.getSelectedKeys().length > 0) {
                    //     aResult.push(oFilterGroupItem);
                    // }

                    var oControl = oFilterGroupItem.getControl();
                    if (oControl.getId().indexOf('smart') > -1) {
                        if (oControl && oControl.getRangeData && oControl.getTokens().length > 0) {
                            aResult.push(oFilterGroupItem);
                        }
                    } else if (oControl.getId().indexOf('date') > -1) {
                        if (oControl && oControl.getValue && oControl.getValue() !== undefined) {
                            aResult.push(oFilterGroupItem);
                        }
                    } else if (oControl.getId().indexOf('input') > -1) {
                        if (oControl && oControl.getValue && oControl.getValue() !== '') {
                            aResult.push(oFilterGroupItem);
                        }
                    } else {
                        if (oControl && oControl.getSelectedKeys && oControl.getSelectedKeys().length > 0) {
                            aResult.push(oFilterGroupItem);
                        }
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
    setDefualtStandard: async function(){
      const oSmartFilterBar = this.byId("smartFilterBar");
      const oSmartVariantManagement = oSmartFilterBar.getVariantManagement();
      const sSelectedKey = oSmartVariantManagement.getSelectionKey();
      console.log(sSelectedKey)
      if(sSelectedKey === "*standard*" || sSelectedKey === "") {
        console.log(this.oFilterBar)
        
        
        let setControlQQueueDate= this.oFilterBar.getControlByKey("QueueDate");
        let setControlQStatus= this.oFilterBar.getControlByKey("Status");
        const oControlConfig = this.oFilterBar._aFields;
   

          if(setControlQQueueDate){
            setControlQQueueDate.setValue({ operator: "DATE", values: [new Date()] }) ;
          } 
          if(setControlQStatus) {
            var getOdata = await this.fetchOdata("StatusHelpSet", false, [
              new Filter("Name", FilterOperator.EQ,"ZOBREQUEUE"),
              new Filter("StatusCode", FilterOperator.NE,"19")
            ]);
            if(getOdata && getOdata.results && getOdata.results.length > 0) {
                 getOdata.results.forEach(function (oItem) {    
                     var oToken = new sap.m.Token({ key: oItem.StatusCode , text: oItem.StatusCode });
                      setControlQStatus.addToken(oToken);
                });
            }
         
          }
      
   
      } 
    },
    onInitialized: async function (oEvent) {
        await this.setDefualtStandard();
    },
    onAfterVariantLoad:async function () {
      var oData, oCustomFieldData;



      if (this.oFilterBar) {
         await this.setDefualtStandard();

     oData = this.oFilterBar.getFilterData();
      const oSmartFilterBar = this.byId("smartFilterBar");
      const oSmartVariantManagement = oSmartFilterBar.getVariantManagement();
      const sSelectedKey = oSmartVariantManagement.getSelectionKey();
      console.log(sSelectedKey)
      if(sSelectedKey === "*standard*" || sSelectedKey === "") {

      }

        
  
   
        let that = this;
        console.log(oData)
        oCustomFieldData = oData["_CUSTOM"];
        console.log(oCustomFieldData)
        if (oCustomFieldData.getCustomField) {
          oCustomFieldData.getCustomField.forEach(function(item, index) {
            console.log(item)
            if(item.Name){
            let setControl = that.oFilterBar.getControlByKey(item.Name);
            console.log(setControl)
              if(item.Name === "QueueDate"){
                let SetDate;
                if (item.values && item.values.length === 2) {
                  SetDate = {
                    operator: item.operator, values: [new Date(item.values[0]),
                    new Date(item.values[1])]
                  };
                } else {
                  if (item.values && item.values.length === 1) {
                    SetDate = { operator:item.operator, values: [new Date(item.values[0])] };

                  }
                }
               setControl.setValue(SetDate);

              }else if(item.Name === "QueueTime" || item.Name === "QueueTime"){
                setControl.setValue(item.value);
              }
            }
 
          });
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
      var that = this;
               try {
                  if (this.oFilterBar) {
                        var oData = this.oFilterBar.getFilterData();
                        var aFilteredItems = this.oFilterBar.getAllFilterItems().filter(function(item) {
                          return ["QueueDate", "QueueTime", "QueueTimeTo"].includes(item.getName());
                        });
                        console.log(aFilteredItems)
                        
                        // const getCustomField = aFilterItems.filter(item => {
                        //   const aCustomData = item.getCustomData();
                        //   return aCustomData && aCustomData.length > 0;
                        // });
                        const getCustomField = aFilteredItems.reduce((acc, item) => {
                          // let aCustomData = item.getCustomData();
                             console.log(item.getName())
                          let setDateObj = {};
                          let setControl = that.oFilterBar.getControlByKey(item.getName());
                            if(setControl.getValue()){
                                if( item.getName() === "QueueDate"){
                                  setDateObj = { Name :item.getName(), operator: "", values: [] };
                                  if (setControl.getValue().operator == "DATERANGE" ||
                                      setControl.getValue().operator == "DATE"
                                  ) {
                                    setDateObj.operator = setControl.getValue().operator;
                                    setDateObj.values = setControl.getValue().values;
                                  } else {
                                    var getDate = formatDateInput.calculateDateRanges(new Date());
                                    setDateObj.operator = setControl.getValue().operator;
                                    setDateObj.values = getDate[setControl.getValue().operator];
                                  }
                           

                            }else if (item.getName() === "QueueTime" || item.getName() === "QueueTimeTo") {
                              console.log(setControl.getValue())

                               let GetTimeFormat = functionHelp.FormatTime12hToMs(setControl.getValue());
                                  setDateObj = { Name :item.getName(), value: setControl.getValue() };
                               
                            }
                            }
                       
                            acc.push(setDateObj);
                          
                          return acc;
                        }, []);
                        // const QueueDate = getCustomField.find(item => item.Name === "QueueDate");
                        // const QueueTime = getCustomField.find(item => item.Name === "QueueTime");
                        // const QueueTimeTo = getCustomField.find(item => item.Name === "QueueTimeTo");
                      
                        if (oData) {
                          console.log(getCustomField)
                          // const mapFilterValue = getCustomField.reduce((acc, item) => {
                          //   console.log(that.getView().byId("QueueDate_DynamicDate"))
                          //    var getByID =  that.getView().byId(item.ID);
                          //     console.log(getByID)
                          //     return acc;
                          // }, []);

                            oData._CUSTOM = {
                              getCustomField
                                // QueueDate:QueueDate,
                                // QueueTime:QueueTime,
                                // QueueTimeTo:QueueTimeTo,
                                // tableSetting: this.getView().getModel(md_jsname).getProperty("/p13nSetting")
                            };
                        }
                        this.oFilterBar.setFilterData(oData, true);
                    }
                } catch (error) {

                }
      // console.log(true)

      
      // if (this.oFilterBar) {
      //   var oData = this.oFilterBar.getFilterData();
      //   if (oData) {
      //     console.log(oData)
      //     oData._CUSTOM = {
      //       // MyOwnFilter_QDate: this.delidate.getValue(),
      //       // MyOwnFilter_Doctype: this.mcob_DocType.getSelectedKeys(),
      //       // tableSetting: this.getView().getModel(md_jsmodel).getProperty("/p13nSetting")
      //     };
      //   }
      //   this.oFilterBar.setFilterData(oData, true);
      // }

    },
    handleMessageViewPress: function (oEvent) {
      var that = this;
      var oBackButton = new sap.m.Button({
        icon: sap.ui.core.IconPool.getIconURI("nav-back"),
        visible: false,
        press: function () {
          that.oMessageView.navigateBack();
          this.setVisible(false);
        }
      });

      this.oMessageView = new sap.m.MessageView({
        showDetailsPageHeader: false,
        itemSelect: function () {
          oBackButton.setVisible(true);
        },
        items: {
          path: 'List>/MessageList',
          template: oMessageTemplate
        },
        groupItems: true
      });

      this.getView().addDependent(this.oMessageView);

      this.oDialog = new sap.m.Dialog({
        content: this.oMessageView,
        contentHeight: "50%",
        contentWidth: "50%",
        endButton: new sap.m.Button({
          text: "Close",
          press: function () {
            this.getParent().close();
          }
        }),
        customHeader: new sap.m.Bar({
          contentLeft: [oBackButton],
          contentMiddle: [
            new sap.m.Text({ text: "Message" })
          ]
        }),
        verticalScrolling: false
      });


      this.oMessageView.navigateBack();
      this.oDialog.open();


    },
    onPressClearMessages: function () {
      this.getView().getModel("List").setProperty("/MessageList", []);
    },
    buttonIconFormatter: function () {
      let sIcon;
      let aMessages = this.getView().getModel("List").getProperty("/MessageList");
      console.log(aMessages);
      aMessages.forEach(function (sMessage) {
        switch (sMessage.type) {
          case "Error":
            sIcon = "sap-icon://message-error";
            break;
          case "Warning":
            sIcon = sIcon !== "sap-icon://message-error" ? "sap-icon://message-warning" : sIcon;
            break;
          case "Success":
            sIcon = sIcon !== "sap-icon://message-error" && sIcon !== "sap-icon://message-warning" ? "sap-icon://message-success" : sIcon;
            break;
          default:
            sIcon = !sIcon ? "sap-icon://message-information" : sIcon;
            break;
        }
      });

      return sIcon;
    },
    buttonTypeFormatter: function () {
      var sHighestSeverityIcon;
      var aMessages = this.getView().getModel("List").getProperty("/MessageList");

      aMessages.forEach(function (sMessage) {

        switch (sMessage.type) {
          case "Error":
            sHighestSeverityIcon = "Negative";
            break;
          case "Warning":
            sHighestSeverityIcon = sHighestSeverityIcon !== "Negative" ? "Critical" : sHighestSeverityIcon;
            break;
          case "Success":
            sHighestSeverityIcon = sHighestSeverityIcon !== "Negative" && sHighestSeverityIcon !== "Critical" ? "Success" : sHighestSeverityIcon;
            break;
          default:
            sHighestSeverityIcon = !sHighestSeverityIcon ? "Neutral" : sHighestSeverityIcon;
            break;
        }
      });

      return sHighestSeverityIcon;
    },

    highestSeverityMessages: function () {
      var sHighestSeverityIconType = this.buttonTypeFormatter();
      var sHighestSeverityMessageType;

      switch (sHighestSeverityIconType) {
        case "Negative":
          sHighestSeverityMessageType = "Error";
          break;
        case "Critical":
          sHighestSeverityMessageType = "Warning";
          break;
        case "Success":
          sHighestSeverityMessageType = "Success";
          break;
        default:
          sHighestSeverityMessageType = !sHighestSeverityMessageType ? "Information" : sHighestSeverityMessageType;
          break;
      }

      return this.getView().getModel("List").getProperty("/MessageList").reduce(function (iNumberOfMessages, oMessageItem) {
        return oMessageItem.type === sHighestSeverityMessageType ? ++iNumberOfMessages : iNumberOfMessages;
      }, 0);
    },




  });
});