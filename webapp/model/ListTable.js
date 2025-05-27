sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device",
], 
function (JSONModel, Device,) {
    "use strict";

    const UsedList = [
      {
        Name : "Status",
        Key : false,
        Type : String,
        Filter : true,
        Visible : true,
        Label : "Status",
        TableConfig:{
            RowType :"Status",
            Importance:"High",
            hAlign:"Center",
            width:"auto",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false

            // Goup:"Second",
            // FilterType :"ComboBox",
            // visibleInFilterBar:true,
            // customControl:false
        }
    },{
        Name : "StatusColor",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Status Color",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            
        }
    },{
        Name : "Queue",
        Key : true,
        Type : String,
        Filter : true,
        Visible : true,
        Label : "Queue No.",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false
        }
    },{
        Name : "CompanyCode",
        Key : true,
        Type : String,
        Filter : true,
        Visible : false,
        Label : "Company Code",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false
        }
    },{
        Name : "CompanyName",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Company Name",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            hAlign:"Center",
            width:"auto",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
        }
    },{
        Name : "QueueType",
        Key : false,
        Type : String,
        Filter : true,
        Visible : false,
        Label : "Queue Type",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:true
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"Text",
            visibleInFilterBar:true,
        }
    },{
        Name : "QueueTypeDesc",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Queue Type Description",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
        }
    },{
        Name : "QueueDate",
        Key : false,
        Type : String,
        Filter : true,
        Visible : true,
        Label : "Queue Date",
        TableConfig:{
            RowType :"Date",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"Date",
            visibleInFilterBar:true,
            customControl:true
        }
    },{
        Name : "LoadDate",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Load Date",
        TableConfig:{
            RowType :"Date",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "QueueTime",
        Key : false,
        Type : String,
        Filter : true,
        Visible : true,
        Label : "Queue Time",
        TableConfig:{
            RowType :"Time",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:true
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"Time",
            visibleInFilterBar:true,
            customControl:true
        }
    },{
        Name : "QueueTimeTo",
        Key : false,
        Type : String,
        Filter : true,
        Visible : true,
        Label : "Queue Time To",
        TableConfig:{
            RowType :"Time",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:true
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"Time",
            visibleInFilterBar:true,
            customControl:true
        }
    },{
        Name : "Shipcond",
        Key : false,
        Type : String,
        Filter : true,
        Visible : false,
        Label : "Shp.Cond.",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false,
        }
    },{
        Name : "ShipcondDesc",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Shp.Cond. Desc",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "VehicleName",
        Key : false,
        Type : String,
        Filter : true,
        Visible : false,
        Label : "Vehicle Name",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false
        }
    },{
        Name : "Supplier",
        Key : true,
        Type : String,
        Filter : true,
        Visible : false,
        Label : "Supplier",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false
        }
    },{
        Name : "SupplierName",
        Key : false,
        Type : String,
        Filter : false,
        Visible : true,
        Label : "Supplier Name",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            hAlign:"Center",
            width:"auto",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "Customer",
        Key : true,
        Type : String,
        Filter : true,
        Visible : false,
        Label : "Customer",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false
        }
    },{
        Name : "MaterialDesc",
        Key : false,
        Type : String,
        Filter : false,
        Visible : true,
        Label : "Material.Desc",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            width:"14em",
            hAlign:"Center",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "Qty",
        Key : false,
        Type : String,
        Filter : false,
        Visible : true,
        Label : "Qty",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            width:"14em",
            hAlign:"Center",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "Unit",
        Key : false,
        Type : String,
        Filter : false,
        Visible : true,
        Label : "Unit",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            width:"14em",
            hAlign:"Center",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "InspecType",
        Key : true,
        Type : String,
        Filter : true,
        Visible : false,
        Label : "InspecType",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false
        }
    },{
        Name : "InspecTypeDes",
        Key : false,
        Type : String,
        Filter : false,
        Visible : true,
        Label : "InspecType Description",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false
        }
    },
    {
        Name : "ActionCodeDes",
        Key : false,
        Type : String,
        Filter : false,
        Visible : true,
        Label : "ActionCode Des",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },
    
    {
        Name : "CustomerName",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Customer Name",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "Shipto",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Ship-to Party",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "ShiptoName",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Ship-to Name",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "Material",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Material",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            hAlign:"Center",
            width:"14em",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:true,
            customControl:false
        } 
    },{
        Name : "MatFullDes",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Mat. Full Desc.",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "CarrierType",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Carrier Type",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "LicensePlate",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "License Plate",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "DriverCode",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Driver Code",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "DriverName",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Driver Name",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
        }
    },{
        Name : "Plant",
        Key : true,
        Type : String,
        Filter : true,
        Visible : false,
        Label : "Plant",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            width:"14em",
            hAlign:"Center",
            Data:false
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false
        }
    },{
        Name : "PlantName",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Plant Name",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            hAlign:"Center",
            width:"14em",
            Data:false
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "ToPlant",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "To Plant",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "ToPlantName",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "To PlantName",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "TransportGrp",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Trans Group",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "TransportGrpDesc",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Trans Group Desc.",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "CreatedBy",
        Key : false,
        Type : String,
        Filter : true,
        Visible : false,
        Label : "Create By",
        TableConfig:{
            RowType :"Text",
            Importance:"High",
            width:"14em",
            hAlign:"Center",
            Data:true
        },
        FilterConfig:{
            Goup:"First",
            FilterType :"ComboBox",
            visibleInFilterBar:true,
            customControl:false
        }
    },{
        Name : "Sender",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Sender",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "DepartFrom",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Department From",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "DepartTo",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "Department To",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "Remark",
        Key : false,
        Type : String,
        Filter : false,
        Visible : true,
        Label : "Remark",
        TableConfig:{
            RowType :"Text",
            Importance:"Low",
            hAlign:"Center",
            width:"auto",
            Data:true
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "ETADate",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "ETA Date",
        TableConfig:{
            RowType :"Date",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "ETDDate",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "ETD Date",
        TableConfig:{
            RowType :"Date",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "RefDocNo",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "RefDoc No.",
        TableConfig:{
            RowType :"Text",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
            Data:true
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    },{
        Name : "RefDocDate",
        Key : false,
        Type : String,
        Filter : false,
        Visible : false,
        Label : "RefDoc Date",
        TableConfig:{
            RowType :"Date",
            Importance:"None",
            width:"14em",
            hAlign:"Center",
            Data:true
        },
        FilterConfig:{
            Goup:"Second",
            FilterType :"Text",
            visibleInFilterBar:false,
            customControl:false
        }
    }];


    return {
        "UsedList" : UsedList
    } ;
});