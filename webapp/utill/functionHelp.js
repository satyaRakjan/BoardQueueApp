sap.ui.define(["sap/ui/model/json/JSONModel","zobre/model/structure", "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator",], function (JSONModel,structure,Filter,FilterOperator) {
    "use strict";
    var HeaderStruc =  structure.structure().CreateQueueForm;
    var ItemsStruc =  structure.structure().CreateQueueTable;
    return {
     FormatTime12hToMs: function (sEvent) {
            console.log(sEvent)
        
            let [time, modifier] = sEvent.trim().split(/\s+/);  // e.g., ["2:03:13", "PM"]
            console.log(modifier)
            let [hours, minutes, seconds] = time.split(":").map(Number);

            if (modifier === "PM" && hours < 12) {
                hours += 12;
            }
            if (modifier === "AM" && hours === 12) {
                hours = 0;
            }
            const numericValue = (hours * 3600 + minutes * 60 + seconds) * 1000;
            console.log(numericValue)
            const edmTime = {
              ms: numericValue,
              __edmType: "Edm.Time",
            };
            
            return edmTime;
    },
    formatTime: function (sEvent) {
        
            // Split the time string into hours, minutes, and seconds
            const [hours, minutes, seconds] = sEvent.split(":").map(Number);
    
            // Calculate the numeric representation (milliseconds since midnight)
            const numericValue = (hours * 3600 + minutes * 60 + seconds) * 1000;
    
            // Construct the Edm.Time object
            const edmTime = {
              ms: numericValue,
              __edmType: "Edm.Time",
            };
            
            return edmTime;
    },

    mapValue: function(oTable,oForm){

        const formatTimeEdm = (sEvent) => {
            let [time, period] = sEvent.split(/\s+/);
            // Extract hours, minutes, and seconds
            let [hours, minutes, seconds] = time.split(":").map(Number);
            console.log(time.split(":").map(Number))
            // Convert to 24-hour format
            if (period === "PM" && hours !== 12) {
                hours += 12;
            } else if (period === "AM" && hours === 12) {
                hours = 0;
            }

            // Calculate total milliseconds from midnight
            const ms = (hours * 3600000) + (minutes * 60000) + (seconds * 1000);

            return {
                ms: ms,
                __edmType: "Edm.Time"
            };
        };
        
      
        const getDefaultValue = (type) => {
            switch (type) {
                case "String": return "";
                case "Decimal": return "0";
                case "Boolean": return false;
                case "Time": return {ms:0,__edmType:"Edm.Time"};
                default: return null; // Default case for unknown types
            }
        };
        
        // Transform the array into an object
            var HeaderProperty = HeaderStruc.reduce((acc, field) => {
                acc[field.Name] = getDefaultValue(field.Type);
                return acc;
            }, {});

            console.log(HeaderProperty)
            var checkValidate = [];
            
            oForm.getAggregation("form").getFormContainers()[0].getFormElements().forEach(function(oElement) {
            
                console.log(oElement)
                var getField = oElement.getFields()[0];
                if(oElement.getLabelControl().getRequired() === true) {
                if(getField.getValue().length > 0){
                    getField.setValueState("None")
                    checkValidate.push(true)

                }else{
                    checkValidate.push(false)

                    getField.setValueState("Error")


                }
                
                // getField.setvalueState("Error")
                }else{
                // getField.setvalueState("None")
                }

                if(HeaderProperty.hasOwnProperty(getField.getName()) === true){
                    switch (getField.getName()) {
                    case "QueueDate":
                        HeaderProperty[getField.getName()] = getField.getValue() ;
                        break;
                    case "QueueTime":
                    case "QueueTimeTo":
                    console.log(getField)
                    HeaderProperty[getField.getName()] =  formatTimeEdm(getField.getValue()) ;
                        break;
                    default:
                        HeaderProperty[getField.getName()] = getField.getValue() ;
            
                    }
                

                }
            })
        
            var ListItems = [];
            oTable.getRows().forEach(function(oElement) {

                var getBiding = oElement.getBindingContext("CreateQueue");
                if(getBiding){
            
                oElement.getCells().forEach(function(oCell) {
                    console.log(oCell)
                    if(oCell.getValue().length > 0){
                    oCell.setValueState("None");
                    checkValidate.push(true);

                    

                    }else{
                    oCell.setValueState("Error");
                    checkValidate.push(false);
                    }

        
                })

                }
            })  
    
        
            oTable.getBinding("rows").getCurrentContexts().forEach(function(oElement) {
                var ItemProperty = ItemsStruc.reduce((acc, field) => {
                acc[field.Name] = getDefaultValue(field.Type);
                return acc;
                },{})
                Object.entries(oElement.getObject()).forEach(([key, value]) => {
                    if(ItemProperty.hasOwnProperty(key) === true){
                    ItemProperty[key] = value.toString();
                    }
                });
                ListItems.push(ItemProperty);
            })
            HeaderProperty["NavItem"] = ListItems;
            return  HeaderProperty;
        },
      
        valueHelpStru: function(sName){
            var result = {
                title:"",
                vPath_f4:"",
                aCol:[]
            }
            switch (sName) {
                case "BaseUnit":
                    result.title = "BaseUnit";
                    result.vPath_f4 = "/MatAddUoMSet"
                    result.aCol = [{ Label: "Material", FieldName: "Material", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "UoM", FieldName: "UoM", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    { Label: "UoMText", FieldName: "UoMText", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                     ];
                     break;
                case "Customer":
                        result.title = "Customer";
                        result.vPath_f4 = "/CustomerHelpSet"
                        result.aCol = [{ Label: "Customer", FieldName: "Customer", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                        { Label: "Name", FieldName: "Name", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                        { Label: "CompanyCode", FieldName: "CompanyCode", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                         ];
                 break;
                 case "Supplier":
                    result.title = "Supplier";
                    result.vPath_f4 = "/SupplierHelpSet";
                    result.aCol = [{ Label: "Supplier", FieldName: "Supplier", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    { Label: "Name", FieldName: "Name", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "City", FieldName: "City", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                ];
                 break;
                case "CompanyCode":
                    result.title = "QueueType";
                    result.vPath_f4 = "/CompanyHelpSet"
                    result.aCol = [{ Label: "CompanyCode", FieldName: "CompanyCode", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    { Label: "CompanyName", FieldName: "CompanyName", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "City", FieldName: "City", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                     ];
                     break;
                case "QueueType":
                    result.title = "QueueType";
                    result.vPath_f4 = "/QueueTypeHelpSet"
                    result.aCol = [{ Label: "QueueType", FieldName: "QueueType", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    { Label: "Description", FieldName: "Description", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                     ];
                     break;
                case "Shipcond":
                    result.title = "ShipCond";
                    result.vPath_f4 = "/ShipCondHelpSet"
                    result.aCol = [{ Label: "ShipCond", FieldName: "ShipCond", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    { Label: "Description", FieldName: "Description", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                     ];
                     break;
                case "Material":
                result.title = "Material";
                result.vPath_f4 = "/MaterialHelpSet"
                result.aCol = [{ Label: "Material", FieldName: "Material", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                { Label: "Description", FieldName: "Description", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                { Label: "MatGroupDes", FieldName: "MatGroupDes", Type: "Text", Key: "", DescKey: '', Filter: "X" },    
                { Label: "WasteNo", FieldName: "WasteNo", Type: "Text", Key: "", DescKey: '', Filter: "X" },    
                { Label: "ActionCodeDes", FieldName: "ActionCodeDes", Type: "Text", Key: "", DescKey: '', Filter: "X" },  
                { Label: "InspecTypeDes", FieldName: "InspecTypeDes", Type: "Text", Key: "", DescKey: '', Filter: "X" },  
                // { Label: "InspecType", FieldName: "InspecType", Type: "Text", Key: "", DescKey: '', Filter: "X" },  
                { Label: "Department", FieldName: "Department", Type: "Text", Key: "", DescKey: '', Filter: "X" },  
                { Label: "Name", FieldName: "SupplierName", Type: "Text", Key: "", DescKey: '', Filter: "X" },      
                ];
                 break;
                case "Plant":
                    result.title = "Plant";
                    result.vPath_f4 = "/PlantHelpSet";
                    result.aCol = [{ Label: "Plant", FieldName: "Plant", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    { Label: "Name", FieldName: "Name", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "City", FieldName: "City", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                ];
                 break;
         
                case "QueueType":
                    result.title = "QueueType";
                    result.vPath_f4 = "/QueueTypeHelpSet";
                    result.aCol = [{ Label: "Supplier", FieldName: "Supplier", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    { Label: "Name", FieldName: "Name", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "Supplier", FieldName: "Supplier", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    ];
                    break;
                case "DepartFrom":
                case "DepartTo":
                    result.title = "Department";
                    result.vPath_f4 = "/DepartHelpSet";
                    result.aCol = [{ Label: "CompanyCode", FieldName: "CompanyCode", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "Department", FieldName: "Department", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    ];
                break;

                case "InspecType":
                result.title = "Inspec Type";
                result.vPath_f4 = "/InspecHelpSet";
                result.aCol = [{ Label: "Description", FieldName: "Description", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                { Label: "InspecType", FieldName: "InspecType", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                ];
                break;

                case "Driver":
                    result.title = "พนักงานขับรถ";
                    result.vPath_f4 = "/DriverHelpSet";
                    result.aCol = [{ Label: "IDCard", FieldName: "IDCard", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "PSPCard", FieldName: "PSPCard", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    { Label: "First Name", FieldName: "NameFirst", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "Last Name", FieldName: "NameLast", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    ];
                    break;
                case "DriverHelp":
                    result.title = "พนักงานผู้ช่วย";
                    result.vPath_f4 = "/DriverHelpSet";
                    result.aCol = [{ Label: "IDCard", FieldName: "IDCard", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "PSPCard", FieldName: "PSPCard", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                    { Label: "First Name", FieldName: "NameFirst", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    { Label: "Last Name", FieldName: "NameLast", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                    ];
                    break;

                case "PurDoc":
                case "PurItem":
                        result.title = "Purchasing Document";
                        result.vPath_f4 = "/PoHelpSet";
                        result.aCol = [{ Label: "PO", FieldName: "PO", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                        { Label: "POItem", FieldName: "POItem", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        { Label: "PODate", FieldName: "PODate", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        { Label: "Supplier", FieldName: "Supplier", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        { Label: "SupplierName", FieldName: "SupplierName", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        { Label: "Material", FieldName: "Material", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        { Label: "MaterialDesc", FieldName: "MaterialDesc", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        { Label: "Quantity", FieldName: "Quantity", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        { Label: "BaseUnit", FieldName: "BaseUnit", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        // { Label: "First Name", FieldName: "NameFirst", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        // { Label: "Last Name", FieldName: "NameLast", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                        ];
                break;
                // case "DriverHelp":
                //     result.title = "พนักงานผู้ช่วย";
                //     result.vPath_f4 = "/DriverHelpSet";
                //     result.aCol = [{ Label: "IDCard", FieldName: "IDCard", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                //     { Label: "PSPCard", FieldName: "PSPCard", Type: "Text", Key: "X", DescKey: '', Filter: "X" },
                //     { Label: "First Name", FieldName: "NameFirst", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                //     { Label: "Last Name", FieldName: "NameLast", Type: "Text", Key: "", DescKey: '', Filter: "X" },
                //     ];
                //  break;
              }


              return result;
        },

        ValueHelpShow: async function (title, vPath_f4, aCol, oModel, oFilters_Odata) {
            return new Promise(function (resolve, reject) {
                var Value_select;
                var that = this;
                //Set template field
                var list_f4 = new sap.m.ColumnListItem();
                var acells = [];
                var aUicells = [];
                var aFilterItems = [];
                var aKey = "";
                var aKeyDesc = "";
                for (const val of aCol) {
                    var path_f = "MD_F4>" + val.FieldName;
                    var oColumn = new sap.ui.table.Column();
                    //For Mobile
                    if (val.Type === "QTY") {
                        acells.push(new sap.m.Text({
                            text: {
                                path: path_f,
                                type: 'sap.ui.model.odata.type.Decimal',
                                constraints: {
                                    displayFormat: 'float',
                                    precision: 18,
                                    scale: 3,
                                    nullable: true
                                },
                                formatOptions: {
                                    preserveDecimals: true
                                }
                            }
                        }));
    
                        oColumn = new sap.ui.table.Column({
                            label: new sap.m.Label({ text: val.Label }),
                            template: new sap.m.Text({
                                text: {
                                    path: path_f,
                                    type: 'sap.ui.model.odata.type.Decimal',
                                    constraints: {
                                        displayFormat: 'float',
                                        precision: 18,
                                        scale: 3,
                                        nullable: true
                                    },
                                    formatOptions: {
                                        preserveDecimals: true
                                    }
                                }
                            }),
                            width: "100px"
                        });
                    }
                    else {
                        acells.push(new sap.m.Text({ text: { path: path_f } }));
    
                        oColumn = new sap.ui.table.Column({
                            label: new sap.m.Label({ text: val.Label }),
                            template: new sap.m.Text({
                                text: {
                                    path: path_f,
                                }
                            }),
                            width: "100px"
                        });
                    }
    
                    //For Other
    
                    aUicells.push(oColumn);
    
    
    
                    //Set Item Filter
                    if (val.Filter === "X") {
                        aFilterItems.push(new sap.ui.comp.filterbar.FilterGroupItem({ groupTitle: "foo", groupName: "gn1", name: val.FieldName, label: val.Label, control: new sap.m.Input({ name: val.FieldName }) }));
                    }
    
    
                    //Get Kes select
                    if (val.Key === "X") {
                        if (aKey === "") {
                            aKey = val.FieldName;
                        }
                        else {
                            aKeyDesc = val.FieldName;
                        }
    
                    }
    
                }
    
                if (aKeyDesc === "") {
                    aKeyDesc = aKey;
                }
    
                list_f4 = new sap.m.ColumnListItem({
                    type: sap.m.ListType.Active,
                    cells: acells,
                });
    
                // Create a TableSelectDialog instance
                // if (!this._oValueHelpDialog) {
                var _oValueHelpDialog = new sap.ui.comp.valuehelpdialog.ValueHelpDialog({
                    supportMultiselect: false,
                    // supportRanges: true, 
                    supportRangesOnly: false,
                    // stretch: sap.ui.Device.system.phone,
                    key: aKey,
                    keys: aKey,
                    descriptionKey: aKeyDesc,
                    title: title,
                    // basicSearchText: "Test",
                    // maxConditions: 10,
                    filterMode: false,
                    ok: function (oEvent) {
                        var oTable = oEvent.getSource().getTable();
                        oTable.setVisibleRowCountMode("Fixed");
                        // visibleRowCountMode:"Fixed",


                        // var aTokens = oEvent.getParameter("tokens");
                        // console.log("D", aTokens[0].getKey());
                        if (oTable.bindRows) {
    
                            var aSelectedIndices = oTable.getSelectedIndices();
                            if (aSelectedIndices.length > 0) {
                                var select_item = [];
                                for (var i = 0; i < aSelectedIndices.length; i++) {
                                    // Retrieve the data from the model using the binding context
                                    var path = oTable.getContextByIndex(aSelectedIndices[i]).sPath;
                                    var row = oTable.getModel("MD_F4").getProperty(path);
                                    if (row.hasOwnProperty("GroupName") || row.isSum) {
                                        continue;
                                    }
                                    select_item.push(row);
                                }
    
                                Value_select = select_item;
                            }
                        }
                        else {
                            var oSelectedItem = oTable.getSelectedItems();
                            if (oSelectedItem) {
    
                                var aVal = [];
                                oSelectedItem.forEach(val => {
                                    var val_get = val.getBindingContext("MD_F4").getProperty();
                                    aVal.push(val_get);
    
                                });
                                // console.log("D", aVal);
                                Value_select = aVal;
                            }
                        }
    
                        resolve(Value_select);
    
                        // oInput.setTokens(aTokens);
                        this.close();
                    },
                    cancel: function () {
                        this.close();
                    }
                });
                // }
    
                var oFilterBar = new sap.ui.comp.filterbar.FilterBar({
                    advancedMode: true,
                    // filterBarExpanded: false,
                    filterBarExpanded: false,
                    isRunningInValueHelpDialog: true,
                    basicSearch: new sap.m.SearchField({ showSearchButton: false }).attachSearch(function () {
                        oFilterBar.search();
                    }),
                    // showGoOnFB: !sap.ui.Device.system.phone,
                    filterGroupItems: aFilterItems,
                    search: function (oEvt) {
                        var sSearchQuery = oEvt.oSource.getBasicSearchValue();
                        var aSelectionSet = oEvt.getParameter("selectionSet");
    
                        var aFilters = aSelectionSet.reduce(function (aResult, oControl) {
                            if (oControl.getValue()) {
                                aResult.push(new Filter({
                                    path: oControl.getName(),
                                    operator: FilterOperator.Contains,
                                    value1: oControl.getValue().toString()
                                }));
                            }
    
                            return aResult;
                        }, []);
    
                        var filterB = [];
                        for (const val of aCol) {
                            if (val.Filter === "X") {
                                filterB.push(new Filter({ path: val.FieldName, operator: FilterOperator.Contains, value1: sSearchQuery }));
                            }
                        }
    
                        aFilters.push(new Filter({
                            filters: filterB,
                            and: false
                        }));
    
    
                        _oValueHelpDialog.getTableAsync().then(function (oTable) {
                            oTable.setVisibleRowCountMode("Fixed");
                            oTable.setBusy(true);
                            if (oTable.bindRows) {
                                oTable.getBinding("rows").filter(aFilters);
                            }
                            if (oTable.bindItems) {
                                oTable.getBinding("items").filter(aFilters);
                            }
                      
                            // This method must be called after binding update of the table.

                            _oValueHelpDialog.update();

                            oTable.setBusy(false);
                        });
                    }
    
                });
    
    
                _oValueHelpDialog.setFilterBar(oFilterBar);
    
                _oValueHelpDialog.setBusy(true);
                _oValueHelpDialog.getTableAsync().then(async function (oTable) {
                    oTable.setVisibleRowCountMode("Fixed");
                    // oTable.setBusy(true);
    
                    // Set the model for the table
    
    
    
                    var JsModel = oTable.getModel("MD_F4");
                    if (!JsModel) {
                        var oJSONModel = new JSONModel();
                        oTable.setModel(oJSONModel, "MD_F4");
                    }
                    var oJsModelF4 = oTable.getModel("MD_F4");
                    console.log(oFilters_Odata)
                    // oFilters.push(new Filter("Plant", FilterOperator.EQ, data.Plant));
                    oModel.read(vPath_f4, {
                        filters: oFilters_Odata,
                        success: function (oData, oResponse) {
                            console.log(oData)
                            // resolve(oData);
                            oJsModelF4.setProperty("/itemf4", oData.results);
                            oJsModelF4.refresh(true);
                            _oValueHelpDialog.setBusy(false);
                            //console.log("Unexpand ", oResponse);
                        },
                        error: function (oError) {
                            reject(oError);
                            _oValueHelpDialog.setBusy(false);
                        }
                    });
                    // that.readDataWithFilter(oModel, vPath_f4, [oFilters_Odata], false).then(function (oData) {
                    // 	oJsModelF4.setProperty("/itemf4", oData.results);
                    // 	oJsModelF4.refresh(true);
                    // 	_oValueHelpDialog.setBusy(false);
                    // });
    
                    // oTable.setModel(this.oProductsModel);
                    if (oTable.getColumns().length > 0) {
                        oTable.removeAllColumns();
                    }
                    // For Desktop and tabled the default table is sap.ui.table.Table
                    if (oTable.bindRows) {
                        // Bind rows to the ODataModel and add columns
                        oTable.bindAggregation("rows", {
                            path: "MD_F4>/itemf4",
                            events: {
                                dataReceived: function () {
                                    _oValueHelpDialog.update();
                                }
                            }
                        });
    
                        for (const val of aCol) {
                            var path_f = "MD_F4>" + val.FieldName;
                            var oColumn = new sap.ui.table.Column();
                            //For Mobile
                            if (val.Type === "QTY") {
    
                                oColumn = new sap.ui.table.Column({
                                    label: new sap.m.Label({ text: val.Label }),
                                    template: new sap.m.Text({
                                        text: {
                                            path: path_f,
                                            type: 'sap.ui.model.odata.type.Decimal',
                                            constraints: {
                                                displayFormat: 'float',
                                                precision: 18,
                                                scale: 3,
                                                nullable: true
                                            },
                                            formatOptions: {
                                                preserveDecimals: true
                                            }
                                        }
                                    }),
                                    width: "auto"
                                });
                            }
                            else {
    
                                oColumn = new sap.ui.table.Column({
                                    label: new sap.m.Label({ text: val.Label }),
                                    template: new sap.m.Text({
                                        text: {
                                            path: path_f,
                                        }
                                    }),
                                    width: "auto"
                                });
                            }
    
                            oTable.addColumn(oColumn);
                        }
                    }
    
                    // For Mobile the default table is sap.m.Table
                    if (oTable.bindItems) {
                        // Bind items to the ODataModel and add columns
    
    
                        oTable.bindAggregation("items", {
                            path: "MD_F4>/itemf4",
                            template: list_f4,
                            events: {
                                dataReceived: function () {
                                    _oValueHelpDialog.update();
                                }
                            }
                        });
    
                        for (const val of aCol) {
                            var oColumn = new sap.m.Column({
                                //id: sName,
                                // width: "5rem",
                                header: new sap.m.Label({
                                    text: val.Label
                                }),
                                hAlign: "Begin",
    
                            });
                            oTable.addColumn(oColumn);
                        }
                    }
                    _oValueHelpDialog.update();
                    // that._oValueHelpDialog.setBusy(false);
                }.bind(this));
    
      
                _oValueHelpDialog.open();
    
            });
        },

    };
});