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
    "zobre/custom/customVariant",
    "sap/m/MessageToast"

], (Controller, History, fioriLibrary,SessionStorageHelper,JSONModel,FilterOperator,functionHelp,Filter,MessageBox,customVariant,MessageToast) => {
    "use strict";
    var sResponsivePaddingClasses = "sapUiResponsivePadding--header sapUiResponsivePadding--content sapUiResponsivePadding--footer";
    return Controller.extend("zobre.controller.Detail", {
        onInit() {


            this._oDataModel = this.getOwnerComponent().getModel("ZOBRE");
            this.attachFile = this.getOwnerComponent().getModel("API_CV_ATTACHMENT_SRV");

            this.structureList =  this.getOwnerComponent().getModel("structureList");
            this.oRouter = this.getOwnerComponent().getRouter();
            this.oRouter.getRoute("RouteDetail").attachPatternMatched(this.onRouteMatched, this);
            this.oTable = this.getView().byId("detailTable");
            this.headerForm = this.getView().byId("DetailForm");
            this.oUploadSet = this.getView().byId("UploadSet");
          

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

     
            this.getView().setModel( new sap.ui.model.json.JSONModel(), "md_att");
        },
        
      onBeforeRouteMatched: function (oEvent) {
        // O111125000021
        //I111125000010
        //I111125000012
      },
      onRouteMatched:async function (oEvent) {
        this.oFCL = this.getView().getParent().getParent();
        this.oButtons = this.getView().getModel("buttons");
        this.ViewModel = this.getView().getModel("Detail");
        this.attachModel = this.getView().getModel("md_att");

    



        
        this.refreshView();



      },
      onAfterRendering: function () {
        this.variantTable = this.getView().byId("VariantDetail");
        let setVariant =     {
          id: "customVariantTable",
          persistencyKey: "VariantKey",
          expandID: "VariantDetail",
          variantEml: this.variantTable
        }
        var oPersInfo = new sap.ui.comp.smartvariants.PersonalizableInfo({
          keyName: "persistencyKey",
          type: "table",
        });
        var that = this;
        let Variant = new customVariant(that.createId(setVariant.id), {
          persistencyKey: setVariant.persistencyKey,
        });
        oPersInfo.setControl(Variant);
        // if (obj.id === "customVariantGI") {

        setVariant.variantEml.addPersonalizableControl(oPersInfo);
        setVariant.variantEml.initialise(
          function () {
            setVariant.variantEml.currentVariantSetModified(false);
          }.bind(that),
          Variant
        );

        Variant.registerFetchData(
          that.onVariantFetchData.bind(that, setVariant.expandID)
        );

        Variant.registerApplyData(that.onVariantApplyData.bind(that));

      },
      refreshView:async function(){
        var oStoredUser = SessionStorageHelper.getItem("DetialObject");
        console.log(oStoredUser)
        this.ViewModel.setProperty("/Detail", oStoredUser);
        this.ViewModel.setProperty("/EditData", {...oStoredUser});
        let variantSelect = this.variantTable.getSelectionKey();
     

        this.ViewBtn.setVisible(false);
        this.EditBtn.setVisible(true);
        this.UndoBtn.setVisible(false);
        this.SaveBtn.setVisible(false);
        this.TableType = "View";
        this.bidingForm("View");
        let getColumns ;
        if (variantSelect === "*standard*") {
          const filteredColumnData =  this.structureList.QueueTable.filter(item => item.Visible === true);

          getColumns =  {
            columns:filteredColumnData,
            sort:filteredColumnData,
            group:filteredColumnData,
          }
        } else {
          let PersistencyKey = this.variantTable.getPersistencyKey();
          getColumns =this.variantTable._getVariantById(variantSelect).getContent()[PersistencyKey].getColumns;
        }

        this.bidingTable(this.TableType,getColumns);
        
        var filter = [new sap.ui.model.Filter("Queue", FilterOperator.EQ, oStoredUser.Queue)]
        var getOdata =   this.fetchOdata("QueueHeaderSet","NavItem",filter);
        getOdata.then(function (data) { 
          if(data.results){
            this.ViewModel.setProperty("/Detail", data.results[0]);
            let copiedDetail = JSON.parse(JSON.stringify(data.results[0]));

            this.ViewModel.setProperty("/EditData",copiedDetail);
            let copiedArray = JSON.parse(JSON.stringify(data.results[0].NavItem.results));
            console.log(data.results[0])

            this.ViewModel.setProperty("/ItemList", data.results[0].NavItem.results);
            this.ViewModel.setProperty("/EditList", copiedArray);
          }


        }.bind(this))
        .catch(function (oError) {
          console.error(oError);
        });

        await this.get_attacfile();

        // var urlParameter = {
        //   LinkedSAPObjectKey:oStoredUser.Queue,
        //   BusinessObjectTypeName: 'OB01',
        //   SemanticObject: '',
        //   SAPObjectType: '',
        //   SAPObjectNodeType: ''
        // };


        // var getAttach =  this.oData_att( this.attachFile,"GET","/GetAllOriginals",urlParameter);
        // getAttach.then(function (data) { 
        //   console.log(data);


        // }.bind(this))
        // .catch(function (oError) {
        //   console.error(oError);
        // });

      },
      bidingForm:function(sType){
        this.headerForm.removeAllContent();
        let QeueuType = this.ViewModel.getProperty("/Detail/Data/QueueType");
        var filteredColumnData = this.structureList.DetailHeader;
        var that = this;
        console.log(QeueuType)
        if(QeueuType === "1"){
          filteredColumnData = filteredColumnData.map(item => 
            item.Name === "Customer" ? { ...item, Visible: false } : item
          );
          
        }else if(QeueuType === "2"){
          filteredColumnData = filteredColumnData.map(item => 
            item.Name === "Supplier" ? { ...item, Visible: false } : item
          );

        }
        let getColumnData = filteredColumnData.filter(item => item.Visible === true);
        console.log(getColumnData)
        getColumnData.forEach(function (oItem) {
          var oControl,oView,oEdit,setPath,setPathEdit,setDes = "";
          var oLabel = new sap.m.Label({ text: oItem.Label, design: "Bold" });

          if(oItem.Data === true){
            setPath = "Detail>/Detail/Data/"+ oItem.Path;
            setPathEdit = "Detail>/EditData/Data/"+ oItem.Path ;
          }else if(oItem.Data === false){
            setPath = "Detail>/Detail/"+ oItem.Path;
            setPathEdit = "Detail>/EditData/"+ oItem.Path ;
          }

          if(oItem.Description !== false){
            if(sType === "View"){
              setDes = {path: "Detail>/Detail/" + oItem.Description}

            }else if(sType === "Edit"){
              setDes = {path: "Detail>/EditData/" + oItem.Description}

            }
          }
          console.log(setDes)
          switch (oItem.Type) {
            case "String":
              console.log(oItem.Path)
              oView = new sap.m.Text({ 
                text: {
                  parts: [
                      { path: setPath },
                      { path: "Detail>/Detail/" + oItem.Description }
                  ],
                  formatter: function(value1, value2) {
                    if(value2){
                      return value1 + " (" + value2+")"; // Concatenate values with a space

                    }else{
                      return value1 ;
                    }
                  }
              }
                // text:  { path:setPath }, 
              });
              oEdit = new sap.m.Input({ 
                name:oItem.Path,
                value: { path:setPathEdit } ,
                description:setDes
              });
                break;
            case "Date":
              oView = new sap.m.Text({
                    text: { 
                        path:setPath, 
                        type: "sap.ui.model.odata.type.Date", 
                        constraints: { displayFormat: "Date" } 
                    }
                });
                oEdit = new sap.m.DatePicker({ 
                  name:oItem.Path,
                  value: { path:setPathEdit } ,valueFormat:"yyyy-MM-dd"});
                break;
            case "Time":
              oView = new sap.m.Text({
                    text: { 
                      path: setPath,
                      type: "sap.ui.model.odata.type.Time",
                      constraints:{ displayFormat: 'Time' }
                   
                    },
                    displayFormat: "HH:mm:ss",
                    valueFormat: "HH:mm:ss"
                });
                oEdit = new sap.m.TimePicker({ 
                    name:oItem.Path,
                    value:{ path:setPathEdit,
                    type: "sap.ui.model.odata.type.Time"},
                    valueFormat: "HH:mm:ss",
                    displayFormat: "HH:mm:ss",
                  
                });
                break;
            default:
              oView = new sap.m.Text({ text: { path:setPath } }); // Default case
               oEdit = new sap.m.Input({ value: { path:setPathEdit }
                ,name:oItem.Path });
              }
          if(sType === "View"){
            oControl = oView;
          }else if(sType === "Edit"){
            if(oItem.ValueHelp === true){
              oEdit.setShowValueHelp(true);
              oEdit.attachValueHelpRequest(that.onValueRequest.bind(that));
            }
         
            oControl = oEdit;
          }

          // if(oItem.Description !== false){
          //   console.log(oControl)
          // //   oControl.bindProperty("description", {
          // //     path: "Detail>/Detail/" + oItem.Description
          // // });          
          // }

          that.headerForm.addContent(oLabel);
          that.headerForm.addContent(oControl);
      });
  
        
      },
      bidingTable: function(sType,sCol){
        console.log(sCol)
        var that = this;
        that.oTable.removeAllColumns();
        sCol.columns.forEach(item => {
          var setTemplate,viewTemplate,editTemplate,setPath,setPathEdit;
          console.log(item)
          var  oColumn = new sap.ui.table.Column({
            name:item.Name,
            label: item.Label,
            visible: item.Visible,
            sortProperty: item.Name,
            filterProperty: item.Name,
            width:item.width
          });
          if(item.Data === true){
            setPath =  "Detail>Data/" + item.Name;
          }else if(item.Data === false){
            setPath =  "Detail>" + item.Name;
          }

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
                    path: setPath,
                  },
                  name:item.Name,
                });

                editTemplate = new sap.m.Input({
                  value: {
                    path: setPath,
                  },
                  name:item.Name,
                  enabled:item.Edited,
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

        let groupedObject = sCol.group.find(function (obj) {
          return  obj.grouped && obj.grouped === true;
        });
        // let setArrayName = ["Queue"];
        if(groupedObject){
          // console.log(this.ViewModel.getProperty("/ItemList"))
          var getArr = [
            ...this.ViewModel.getProperty("/ItemList"),
          ];

          var result = [];
          Object.entries(getArr).forEach(([key, value]) => {
            var existingGroup = result.find(function (group) {
              return group[groupedObject.name] === value[groupedObject.name];
            });
            if (existingGroup) {
              existingGroup.Node.push(value);
            } else {
              result.push({
                [groupedObject.name]: value[groupedObject.name],
                Node: [value],
              });
            }
          }); 
          that.ViewModel.setProperty("/ComponentTemp", result),
          that.oTable.setUseGroupMode(true);
          that.oTable.setGroupHeaderProperty([groupedObject.name]);
          that.oTable.bindAggregation(
            "rows",
            {
              path: "Detail>/ComponentTemp",
              parameters: { arrayNames: ["Node"] },
            },
            true
          );


          
        }else{
          
        if(sType === "View"){
          
          that.oTable.bindAggregation(
            "rows",
            {
              path: "Detail>/ItemList",
              parameters: { arrayNames: ["Queue"] },
            },
            true
          );
        }else if(sType === "Edit"){
          that.oTable.bindAggregation(
            "rows",
            {
              path: "Detail>/EditList",
              parameters: { arrayNames: ["Queue"] },
            },
            true
          );
        }
        }

        let setSorter = [];
        Object.entries(sCol.sort).forEach(([key, val]) => {
          if(val.sorted && val.sorted === true){
            setSorter.push(new sap.ui.model.Sorter(val.name, val.descending));
          }
        });

        var oBinding = that.oTable.getBinding("rows");
        oBinding.sort(setSorter);
        // oModel.refresh(true);


        // console.log(groupedObject)

        

      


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
                  case "Material":
                    case "PurDoc":
                      case "PurItem":
                    let getQeueuType =  that.ViewModel.getProperty("/EditData/Data/QueueType");
                    console.log(that.ViewModel.getProperty("/EditData/Data/Supplier"))
                   if(getQeueuType === "1"){
                    oFilters.push(new Filter("Supplier", FilterOperator.EQ,that.ViewModel.getProperty("/EditData/Data/Supplier")));
  
                    
  
                  }else if(getQeueuType === "2"){
                    oFilters.push(new Filter("Supplier", FilterOperator.EQ, that.ViewModel.getProperty("/EditData/Data/Customer")));
  
                  }
                  break;
                  case "BaseUnit":
                    // if ((data.Plant != "" || data.Plant != null ) && (data.Sloc != "" || data.Sloc != null )) {
                    oFilters.push(new Filter("Material", FilterOperator.EQ, data.Data.Material));
                    // }
        
                    break;
                    case "DepartFrom":
                      case "DepartTo":
                      
                      oFilters.push(new Filter("CompanyCode", FilterOperator.EQ,that.ViewModel.getProperty("/EditData/CompanyCode")));
          
                      break;
                  default:
                    break;
                }
                var oModel = this.getOwnerComponent().getModel("ZOBRE");
                
                await functionHelp.ValueHelpShow(getValueStru.title, getValueStru.vPath_f4, getValueStru.aCol, oModel, oFilters).then(async function (oData) {
                    // console.log(oData);
                    for (const data_f4 of oData) {
                      console.log(data_f4)
                        switch (sName) {
                          case "BaseUnit":
                            oEvent.getSource().setValue(data_f4.UoM);
                            break;
                           case "CompanyCode":
                            // that.ViewModel.setProperty("/Detail", oStoredUser);
                            that.ViewModel.setProperty("/EditData/CompanyName", data_f4.CompanyName);

                            // setPathEdit = "Detail>/EditData/"+ oItem.Path ;
                            oEvent.getSource().setValue(data_f4.CompanyCode);
                            break;
                            case "Shipcond":
                              oEvent.getSource().setValue(data_f4.ShipCond);
                             break;
                             case "Plant":
                              oEvent.getSource().setValue(data_f4.Plant);
                             break;
                            case "Supplier":
                              that.ViewModel.setProperty("/EditData/SupplierName", data_f4.Name);
                              oEvent.getSource().setValue(data_f4.Supplier);
                              break;
                            case "Customer":
                              that.ViewModel.setProperty("/EditData/CustomerName", data_f4.Name);
                              oEvent.getSource().setValue(data_f4.Customer);
                              break;
                            case "QueueType":
                              oEvent.getSource().setValue(data_f4.QueueType);
                              break;
                            case "Material":
                              if(path){
                                that.ViewModel.setProperty(path+"/InspecType",data_f4.InspecType);
                                that.ViewModel.setProperty(path+"/InspecTypeDes",data_f4.InspecTypeDes);
                                that.ViewModel.setProperty(path+"/MaterialDes",data_f4.Description)
                                that.ViewModel.setProperty(path+"/ActionCodeDes",data_f4.ActionCodeDes)
                                that.ViewModel.setProperty(path+"/WasteNo",data_f4.WasteNo)
                                that.ViewModel.setProperty(path+"/MatGroupDes",data_f4.MatGroupDes)

                        
   
                               }
                                oEvent.getSource().setValue(data_f4.Material);
                              break;
                            
                            case "DepartFrom":
                              if(path){
                                that.ViewModel.setProperty(path+"/DepartFrom",data_f4.Department)
    
                               }
                              // that.ViewModel.setProperty("/EditData/Data/DepartFrom", data_f4.Department);
                              break;
                            case "DepartTo":
                              if(path){
                                that.ViewModel.setProperty(path+"/DepartTo",data_f4.Department)
    
                               }
                              // that.ViewModel.setProperty("/EditData/Data/DepartTo",data_f4.Department);
                              break;
                            case "InspecType":
                              if(path){
                                that.ViewModel.setProperty(path+"/InspecType",data_f4.InspecType)
                                that.ViewModel.setProperty(path+"/InspecTypeDes",data_f4.Description)
                               }
                              // that.ViewModel.setProperty("/EditData/InspecType",data_f4.InspecType);
                              break;
                            case "Driver":
                                // that.QueueModel.setProperty("/Header/CompanyName",data_f4.CompanyName);
                                that.ViewModel.setProperty("/EditData/Data/Driver",data_f4.NameFirst);
                             break;
                            case "DriverHelp":
                                  that.ViewModel.setProperty("/EditData/Data/DriverHelp",data_f4.PSPCard);
                                
                              break;
                            case "PurDoc":
                              case "PurItem":
                            
                                  if(path){
                                    
                                    that.ViewModel.setProperty(path+"/Data/BaseUnit",data_f4.BaseUnit);
                                    that.ViewModel.setProperty(path+"/Data/Quantity",data_f4.Quantity);
                                    that.ViewModel.setProperty(path+"/Data/PurDoc",data_f4.PO);
                                    that.ViewModel.setProperty(path+"/Data/PurItem",data_f4.POItem);
                                    that.ViewModel.setProperty(path+"/MaterialDes",data_f4.MaterialDesc)
                                    that.ViewModel.setProperty(path+"/Data/Material",data_f4.Material)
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
                        //await get_capacity(data);
                        // model.setProperty(path, data);
                    }
  
                });
      },
      helpMapColumn:function(){
        var that = this;
        var findaColumnsData = [];
        this.oTable.getColumns().forEach((oColumn, index) => {
          let filteredColumnData =  that.structureList.QueueTable.find(item => item.Name === oColumn.getName());
          var setColumn = new Object({
            label: filteredColumnData.Label,
            visible: filteredColumnData.Visible,
            name: filteredColumnData.Name,
            Label: filteredColumnData.Label,
            Name: filteredColumnData.Name,
            Data:filteredColumnData.Data,
            Edited:filteredColumnData.Edited,
            Type:filteredColumnData.Type,
            require: filteredColumnData.require,
            valueHelp: filteredColumnData.valueHelp,
            Visible:  oColumn.getVisible(),
            sorted: oColumn.getSorted(),
            descending:  oColumn.getSortOrder() == "Descending" ? true : false,
            grouped: oColumn.getGrouped(),
            width: filteredColumnData.width,
          });
          findaColumnsData.push(setColumn);
        });
        var ColumnObject = {
          columns: findaColumnsData,
          sort: findaColumnsData,
          group: findaColumnsData,
        };

        return ColumnObject;
      },

      onEditPress: function(oEvent){
        let oControl = oEvent.getSource();
        let getName = oControl.getText();
        this.TableType = getName;
        var that = this;
        let getColumns = this.helpMapColumn();
        // const filteredColumnData =  that.structureList.QueueTable.filter(item => item.Visible === true);
        const getHeadeDetail = this.ViewModel.getProperty("/Detail");
        // getHeadeDetail.ZM1 = "X";
        switch (getName) {
          case "View":
            this.ViewBtn.setVisible(false);
            this.EditBtn.setVisible(true);
            this.UndoBtn.setVisible(false);
            this.SaveBtn.setVisible(false);
       
            this.bidingForm(getName);
            this.bidingTable(getName,getColumns);

            
              break;
          case "Edit":

            if(getHeadeDetail.ZM1.length > 0){
              MessageBox.error("ไม่สามารถแก้ไขได้เนื่องจาก มีการรับ ZM1 โปรดยกเลิกรายการ ZM1 ก่อนแก้ไข"); 

              
            }else{
              if(getHeadeDetail.QueueType !== "01"){
                MessageBox.error("ไม่สามารถแก้ไขได้เนื่องจาก คิวที่ต้องการแก้ไข ไม่ใช่คิวประเภท Used"); 
              }else{
              this.ViewBtn.setVisible(true);
              this.EditBtn.setVisible(false);
              this.UndoBtn.setVisible(true);
              this.SaveBtn.setVisible(true);

              this.bidingForm(getName);
              this.bidingTable(getName,getColumns);
              }

            }
       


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
            console.log(getList)
            getHeader["NavItem"] = getList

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
      oData_att: async function (oModel, sMethod, sPath, sUrlPara) {
        return new Promise(function (resolve, reject) {
          //console.log(aFilters);
          oModel.callFunction(
            sPath, {
            method: sMethod,
            urlParameters: sUrlPara,
            success: function (oData, response) {
  
              resolve(oData);
  
            },
            error: function (req, status, oError) {
              // var err = req.responseJSON.value;
              // var err = req.responseText;
              // console.log("oError API", err);
              reject(oError);
            }
          });
  
        });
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
              }
              resolve(oData);
            },
            error: (oError, response) => {
              reject(oError);
            },
          });
        });
      },

      onUploadCompleted: async function (oEvent) {
        var oStatus = oEvent.getParameter("status");
        console.log(oEvent)
        // this.byId("versionButton").setEnabled(false);
        var oItem = oEvent.getParameter("item");
        console.log(oItem)
        if (oStatus && oStatus !== 201) {
          oItem.setUploadState("Error");
          oItem.removeAllStatuses();
        } else {
  
          // this.oUploadSet.removeAllItems(oItem);

          // this.oUploadSet.removeAllItems();
          this.oUploadSet.destroyItems();
          this.oUploadSet.destroyIncompleteItems();

          await this.get_attacfile();

          this.oUploadSet.getBinding("items").refresh();
          MessageBox.success("Upload File Successfully.");
        }


  
  
      },
      onBeforeUploadStarts: function (oEvent) {

        var oHeaderItem = oEvent.getParameter("item"),
          slugVal = encodeURIComponent(oHeaderItem.getFileName()),
          MediaType = oHeaderItem.getMediaType(),
          ZOBJ = "OB01";
        oHeaderItem.removeAllStatuses();
  
        oHeaderItem.addHeaderField(new sap.ui.core.Item({
          key: "slug",
          text: slugVal
        }));
  
        oHeaderItem.addHeaderField(new sap.ui.core.Item({
          key: "content-type",
          text: MediaType
        }));
  
        // oHeaderItem.addHeaderField(new sap.ui.core.Item({
        // 	key: "Content",
        // 	text: oHeaderItem.getFileObject()
        // }));
  
  
        oHeaderItem.addHeaderField(new sap.ui.core.Item({
          key: "BusinessObjectTypeName",
          text: ZOBJ
        }));
        oHeaderItem.addHeaderField(new sap.ui.core.Item({
          key: "LinkedSAPObjectKey",
          text:this.ViewModel.getProperty("/Detail/Queue")
        }));
  
  
        var token = this.getOwnerComponent().getModel().getSecurityToken();
  
        // console.log(token);
  
        oHeaderItem.addHeaderField(new sap.ui.core.Item({
          key: "x-csrf-token",
          text: token
        }));


        console.log(oHeaderItem)
  
  
      },
      onRenamedfile: async function (oEvent) {
        // var oStatus = oEvent.getParameter("status")
        // this.byId("versionButton").setEnabled(false);
        var oItem = oEvent.getParameter("item"),
          slugVal = encodeURIComponent(oItem.getFileName()),
          MediaType = oItem.getMediaType(),
          Path = oItem.getBindingContext("md_att").getPath();
        var oData_Att = this.getView().getModel("md_att").getProperty(Path);
        // debugger
        // if (oStatus && oStatus !== 201) {
        // 	MessageToast.show("Rename File Error.");
        // } else {
        var urlParameter = {
          DocumentInfoRecordDocNumber: oData_Att.DocumentInfoRecordDocNumber,
          DocumentInfoRecordDocType: oData_Att.DocumentInfoRecordDocType,
          DocumentInfoRecordDocVersion: oData_Att.DocumentInfoRecordDocVersion,
          DocumentInfoRecordDocPart: oData_Att.DocumentInfoRecordDocPart,
          LogicalDocument: oData_Att.LogicalDocument,
          ArchiveDocumentID: oData_Att.ArchiveDocumentID,
          BusinessObjectTypeName: oData_Att.BusinessObjectTypeName,
          LinkedSAPObjectKey: oData_Att.LinkedSAPObjectKey,
          SemanticObject: oData_Att.SemanticObject,
          FileName: slugVal
        };
        console.log(urlParameter)
        await this.oData_att( this.attachFile, "POST", "/RenameAttachment", urlParameter).then(async function (oData) {
          MessageBox.success("Rename File Successfully.");
        }).catch(function (oError) {

          MessageBox.error("Rename File Error.");
        });
  
        // }
      },

      onOpenfile: async function (oEvent) {
        var oHeaderItem = oEvent.getParameter("item"),
          slugVal = oHeaderItem.getFileName(),
          MediaType = oHeaderItem.getMediaType(),
          Path = oHeaderItem.getBindingContext("md_att").getPath();
        var oData_Att = this.getView().getModel("md_att").getProperty(Path);
  
        var opdfViewer = new sap.m.PDFViewer();
        this.getView().addDependent(opdfViewer);
        var sServiceURL = this.getView().getModel().sServiceUrl;
        var url = window.location.href.split('#')[0];
        opdfViewer.setSource(oData_Att.url);
        opdfViewer.setTitle("My PDF");
        opdfViewer.open();
        // debugger
        // sap.m.URLHelper.redirect(oData_Att.url, true);
      },
  
      onRemoveAtt: async function (oEvent) {
  
        var oHeaderItem = oEvent.getParameter("item"),
          slugVal = oHeaderItem.getFileName(),
          MediaType = oHeaderItem.getMediaType(),
          Path = oHeaderItem.getBindingContext("md_att").getPath();
        var oData_Att = this.getView().getModel("md_att").getProperty(Path);
        var that = this;
        console.log(oEvent.getSource())
        console.log(oHeaderItem)
        var eNtity = "/AttachmentContentSet(DocumentInfoRecordDocType='" + oData_Att.DocumentInfoRecordDocType + "',DocumentInfoRecordDocNumber='" + oData_Att.DocumentInfoRecordDocNumber + "',DocumentInfoRecordDocPart='" + oData_Att.DocumentInfoRecordDocPart + "',DocumentInfoRecordDocVersion='" + oData_Att.DocumentInfoRecordDocVersion + "',LogicalDocument='" + oData_Att.LogicalDocument + "',ArchiveDocumentID='" + oData_Att.ArchiveDocumentID + "',LinkedSAPObjectKey='" + oData_Att.LinkedSAPObjectKey + "',BusinessObjectTypeName='" + oData_Att.BusinessObjectTypeName + "')";
 

      //   MessageBox.confirm("คุณแน่ใจที่จะลบรายการนี้ ?", {
      //     title: "Confirm",
      //     actions: [sap.m.MessageBox.Action.OK, sap.m.MessageBox.Action.CLOSE],
      //     onClose:async function (sAction) {
      //         if (sAction === "OK") {
      //           await that.deleteData(that.attachFile, eNtity).then(async function (oData) {
      //             that.oUploadSet.removeItem(oHeaderItem);
      //             oHeaderItem ? oHeaderItem.destroy() : null;
      //             MessageToast.show("Delete File Successfully.");
      
      //           }).catch(function (oError) {
      //             console.log("oError", oError);
      //             MessageToast.show("Delete File Error.");
      //           });
      //         } else {
      //         }
      //     },
      //     emphasizedAction: "OK",
      //     styleClass: sResponsivePaddingClasses,
      //     dependentOn: this.getView()
      // });

  
  
        // return false;
      },
      onAfterItemRemoved:async function (oEvent) {

        var oHeaderItem = oEvent.getParameter("item"),
        slugVal = oHeaderItem.getFileName(),
        MediaType = oHeaderItem.getMediaType(),
        Path = oHeaderItem.getBindingContext("md_att").getPath();
      var oData_Att = this.getView().getModel("md_att").getProperty(Path);
      var that = this;
      console.log(oEvent.getSource())
      console.log(oHeaderItem)
      var eNtity = "/AttachmentContentSet(DocumentInfoRecordDocType='" + oData_Att.DocumentInfoRecordDocType + "',DocumentInfoRecordDocNumber='" + oData_Att.DocumentInfoRecordDocNumber + "',DocumentInfoRecordDocPart='" + oData_Att.DocumentInfoRecordDocPart + "',DocumentInfoRecordDocVersion='" + oData_Att.DocumentInfoRecordDocVersion + "',LogicalDocument='" + oData_Att.LogicalDocument + "',ArchiveDocumentID='" + oData_Att.ArchiveDocumentID + "',LinkedSAPObjectKey='" + oData_Att.LinkedSAPObjectKey + "',BusinessObjectTypeName='" + oData_Att.BusinessObjectTypeName + "')";

            await that.deleteData(that.attachFile, eNtity).then(async function (oData) {
                  that.oUploadSet.removeItem(oHeaderItem);
                  oHeaderItem ? oHeaderItem.destroy() : null;
                  MessageBox.success("Delete File Successfully.");
                  that.get_attacfile();
                }).catch(function (oError) {
                  console.log("oError", oError);
                  MessageBox.success("Delete File Error.");
                  that.get_attacfile();
                });
      },
      get_attacfile: async function () {
        var that = this;
        var oView = this.getView();
        // var tap_att = oView.byId("obj_tab_attac");
  
        var rowdata = {};
        var rowdata_s = {};
        var markers = [];
        var statuses = [];
        var File = [];

        // tap_att.setBusy(true);
  
        var urlParameter = {
          LinkedSAPObjectKey:  this.ViewModel.getProperty("/Detail/Queue"),
          BusinessObjectTypeName: 'OB01',
          SemanticObject: '',
          SAPObjectType: '',
          SAPObjectNodeType: ''
        };
        await this.oData_att( this.attachFile, "GET", "/GetAllOriginals", urlParameter).then(async function (oData) {
          console.log("Data ATT", oData);
          for (const val of oData.results) {
            rowdata["ArchiveDocumentID"] = val.ArchiveDocumentID;
            rowdata["BusinessObjectType"] = val.BusinessObjectType;
            rowdata["BusinessObjectTypeName"] = val.BusinessObjectTypeName;
            rowdata["DocumentInfoRecordDocNumber"] = val.DocumentInfoRecordDocNumber;
            rowdata["DocumentInfoRecordDocPart"] = val.DocumentInfoRecordDocPart;
            rowdata["DocumentInfoRecordDocType"] = val.DocumentInfoRecordDocType;
            rowdata["DocumentInfoRecordDocVersion"] = val.DocumentInfoRecordDocVersion;
            var url = "/sap/opu/odata/sap/API_CV_ATTACHMENT_SRV/AttachmentContentSet(DocumentInfoRecordDocType='" + val.DocumentInfoRecordDocType + "',DocumentInfoRecordDocNumber='" + val.DocumentInfoRecordDocNumber + "',DocumentInfoRecordDocPart='" + val.DocumentInfoRecordDocPart + "',DocumentInfoRecordDocVersion='" + val.DocumentInfoRecordDocVersion + "',LogicalDocument='" + val.LogicalDocument + "',ArchiveDocumentID='" + val.ArchiveDocumentID + "',LinkedSAPObjectKey='" + val.LinkedSAPObjectKey + "',BusinessObjectTypeName='" + val.BusinessObjectTypeName + "')/$value";
            rowdata["url"] = url;
            // rowdata["thumbnailUrl"] = url;
            rowdata["FileName"] = val.FileName;
            rowdata["MimeType"] = val.MimeType;
            rowdata["LinkedSAPObjectKey"] = val.LinkedSAPObjectKey;
            rowdata["LogicalDocument"] = val.LogicalDocument;
            rowdata["SAPObjectNodeType"] = val.SAPObjectNodeType;
            rowdata["SAPObjectType"] = val.SAPObjectType;
            rowdata["SemanticObject"] = val.SemanticObject;
  
            rowdata_s["title"] = "Uploaded By";
            rowdata_s["text"] = val.CreatedByUserFullName;
            rowdata_s["active"] = false;
            statuses.push(rowdata_s);
            rowdata_s = {};
  
            rowdata_s["title"] = "Uploaded On";
  
            var date = new Date(val.CreationDateTime);
            var dateFormat = sap.ui.core.format.DateFormat.getDateInstance({
              pattern: "dd-MM-yyyy HH:mm:ss"
            });
            var fdateFormatted = dateFormat.format(date);
            rowdata_s["text"] = fdateFormatted;
            rowdata_s["active"] = false;
            statuses.push(rowdata_s);
            rowdata_s = {};
  
            rowdata_s["title"] = "File Size";
            rowdata_s["text"] = formatFileSize(val.FileSize);
            rowdata_s["active"] = false;
            statuses.push(rowdata_s);
            rowdata_s = {};
  
            rowdata_s["title"] = "Source";
            rowdata_s["text"] = val.Source;
            rowdata_s["active"] = false;
            statuses.push(rowdata_s);
            rowdata_s = {};
  
            rowdata["uploadState"] = "Complete";
            rowdata["statuses"] = statuses;
            statuses = [];
  
            var ExternalDocumentStatus = "";
            var entity = "/A_DocumentInfoRecordAttch(DocumentInfoRecordDocType='" + val.DocumentInfoRecordDocType + "',DocumentInfoRecordDocNumber='" + val.DocumentInfoRecordDocNumber + "',DocumentInfoRecordDocVersion='" + val.DocumentInfoRecordDocVersion + "',DocumentInfoRecordDocPart='" + val.DocumentInfoRecordDocPart + "')";
            await that.readData( that.attachFile, entity).then(function (oDataInfo) {
              // console.log("DocumentInfoRecordAttch", oDataInfo);
              ExternalDocumentStatus = oDataInfo.ExternalDocumentStatus;
            });
  
            if(ExternalDocumentStatus == "10")
            {
              File.push(rowdata);
            }
            rowdata = {};
  
          }
  
          var oModel = new sap.ui.model.json.JSONModel();
          console.log("oData_file", File);
  
          var Files = {};
  
          Files = { File };
          // oModel.setData(Files);
          // oView.setModel(oModel, "md_att");
          // console.log(          that.attachModel.getProperty("/"))
          // that.attachModel.getProperty("/");
          that.attachModel.setProperty("/",Files)
          Files = {};
        }).catch(function (oError) {
          // that.get_attacfile();
          // Handle error
          console.log("oError", oError);
        });
  
        // tap_att.setBusy(false);
  
        function formatFileSize(bytes) {
          if (bytes === 0) return '0 Bytes';
          const k = 1024;
          const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
          const i = parseInt(Math.floor(Math.log(bytes) / Math.log(k)));
          return Math.round(100 * (bytes / Math.pow(k, i))) / 100 + ' ' + sizes[i];
        }
      },
    
      readData: async function (oModel, sPath) {
        return new Promise(function (resolve, reject) {
          //console.log(aFilters);
          oModel.read(sPath, {
            success: function (oData, oResponse) {
              resolve(oData);
              //console.log("Unexpand ", oResponse);
            },
            error: function (oError) {
              reject(oError);
            }
          });
        });
      },
      deleteData: async function (oModel, sPath) {
        return new Promise(function (resolve, reject) {
          //console.log(aFilters);
          oModel.remove(sPath, {
            success: function (oData) {
              resolve(oData);
            },
            error: function (oError) {
              reject(oError);
            },
          });
  
        });
      },
      _registerForP13n: function (sCol) {

        this._initialData = sCol;
      },
      _setInitialData: function () {
        var oView = this.getView();
        var oSelectionPanel = oView.byId("columnsPanel");
        var oSortPanel = oView.byId("sortPanel");
        var oGroupPanel = oView.byId("groupPanel");
        this._tempInitaial = { ...this._initialData };

        oSelectionPanel.setP13nData(this._tempInitaial.columns);
        oSortPanel.setP13nData(this._tempInitaial.sort);
        oGroupPanel.setP13nData(this._tempInitaial.group);
        oGroupPanel.setQueryLimit(1);
      },
      openPersoDialog: function (oEvt) {

        let getColumns = this.helpMapColumn();

        this._registerForP13n(getColumns);

        var oView = this.getView();
        var oPopup = oView.byId("p13nPopup");
        var oGroupPanel = oView.byId("groupPanel");

        if(this.TableType === "Edit"){

          oGroupPanel.setQueryLimit(0);
        }else{
          oGroupPanel.setQueryLimit(1);

        }
        if (!this._bIsOpen) {
          this._setInitialData();
          this._bIsOpen = true;
        } else {
          this._setInitialData();
        }

        oPopup.open(oEvt.getSource());
      },
  
      onCloseP13n: function (oEvt) {
        // var slectTabBar = this.getView().byId("IconTabBar");
        // var getKey = slectTabBar.getSelectedKey();

        var sReason = oEvt.getParameter("reason");
        var oView = this.getView();
        if (sReason == "Ok") {
     
          var oP13nState = {
            columns: oView.byId("columnsPanel").getP13nData(),
            sort: oView.byId("sortPanel").getP13nData(),
            group: oView.byId("groupPanel").getP13nData(),
          };
          console.log(oP13nState)
          this.handleVaraintModification();
          this.bidingTable(this.TableType,oP13nState);

          // this.bidingIconTab(getKey, oP13nState);
        } else {
        }
      },
      onVariantFetchData: function (sTable) {
        const aColumnsData = [];
        // var getGroup;
        // if (this.oTable.getGroupHeaderProperty() && this.oTable.getUseGroupMode()) {
        //   getGroup = getTable.getGroupHeaderProperty();
        // }
        // this.oTable.getColumns().forEach((oColumn, index) => {
        //   var setColumn = new Object();
        //   setColumn.label = oColumn.getLabel().getText();
        //   setColumn.visible = oColumn.getVisible();
        //   setColumn.valueID = oColumn.getName();
        //   setColumn.name = oColumn.getName();
        //   setColumn.descending = oColumn.getSortOrder() == "Descending" ? true : false;

        //   if (getGroup && getGroup === oColumn.getName()) {
        //     setColumn.grouped = true;
        //   } else {
        //     setColumn.grouped = false;
        //   }


        //   if (oColumn.getTemplate().getBindingInfo("unit")) {

        //     setColumn.unit = true;
        //     setColumn.unitPath = oColumn
        //       .getTemplate()
        //       .getBindingInfo("unit").parts[0];
        //   } else {
        //     setColumn.unit = false;
        //   }
        //   aColumnsData.push(setColumn);
        // });
        let getColumns = this.helpMapColumn();
        return {
          getColumns
          // ColumnsVal: {
          //   columns: aColumnsData,
          //   sort: aColumnsData,
          //   group: aColumnsData,
          // },
        };
      },

      onVariantApplyData: function (oData) {

        let aColumns = oData.getColumns;

        console.log(oData.getColumns.columns)
        if(oData.getColumns.columns.length === 0){
          let setData = this.structureList.QueueTable.filter(item => item.Visible === true);
          aColumns = {
            columns: setData,
            sort: setData,
            group: setData,
          };
        }else{
           aColumns = oData.getColumns;

        }
        this.bidingTable(this.TableType,aColumns);
        // if (aColumns.columns.length == 0) {
        //   this.bidingIconTab("All", "Init");
        // } else {
        //   this.bidingIconTab(getSelectTab, aColumns);
        // }
      },
      handleColumnMove: function (oEvent) {
        this.handleVaraintModification();
      },
      handleVaraintModification: function () {
        // var slectTabBar = this.getView().byId("IconTabBar");
        // var getKey = slectTabBar.getSelectedKey();
        this.variantTable = this.getView().byId("VariantDetail"); 
        // var getVariant = this._getVariant(getKey);

        this.variantTable.currentVariantSetModified(true);
      },

    
   
    });
});