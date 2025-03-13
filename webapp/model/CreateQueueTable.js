sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device",
], 
function (JSONModel, Device,) {
    "use strict";

    const HeaderData = [
      {Name : "Plant",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:true,Label : "Plant",Description:"PlantName"},
      {Name : "QueueType",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:true,Label : "Queue Type",Description:"QueueTypeDesc"},
      // {Name : "InspType",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:false,Label : "InspType",Description:false},
      {Name : "QueueDate",Type:"String",require:true,Field : "Date",Visible : true,ValueHelp:false,Label : "Queue Date",Description:false},
      {Name : "QueueTime",Type:"Time",require:true,Field : "Time",Visible : true,ValueHelp:false,Label : "Queue Time From",Description:false},
      {Name : "QueueTimeTo",Type:"Time",require:true,Field : "Time",Visible : true,ValueHelp:false,Label : "Queue Time To",Description:false},
      {Name : "LoadDate",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "LoadDate",Description:false},
      {Name : "Shipcond",Type:"String",require:false,Field : "Text",Visible : true,ValueHelp:true,Label : "Shipcond",Description:"ShipcondDesc"},
      {Name : "TransportGrp",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "TransportGrp",Description:"TransportGrpDesc"},
      {Name : "VehicleName",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:false,Label : "ทะเบียนรถ",Description:false},
      {Name : "Supplier",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:true,Label : "รหัสคู่ค้า",Description:false},
      {Name : "Customer",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:true,Label : "รหัสคู่ค้า",Description:false},
      {Name : "ETADate",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ETADate",Description:false},
      {Name : "ETDDate",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ETDDate",Description:false},
      {Name : "RefDocNo",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "RefDocNo",Description:false},
      {Name : "RefDocDate",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "RefDocDate",Description:false},
      {Name : "CountryOrigin",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CountryOrigin",Description:false},
      {Name : "CountryDes",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CountryDes",Description:false},
      {Name : "PortOrigin",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "PortOrigin",Description:false},
      {Name : "PortDes",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "PortDes",Description:false},
      {Name : "BookingCode",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "BookingCode",Description:false},
      {Name : "ContainerNo",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ContainerNo",Description:false},
      {Name : "ContainerWeight",Type:"Decimal",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ContainerWeight",Description:false},
      {Name : "SealNo",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "SealNo",Description:false},
      {Name : "TankNo",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "TankNo",Description:false},
      {Name : "TagID",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "TagID",Description:false},
      {Name : "Return",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Return",Description:false},
      {Name : "Cyyard",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Cyyard",Description:false},
      {Name : "Paperless",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Paperless",Description:false},
      {Name : "VesselName",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "VesselName",Description:false},
      {Name : "CustomInv",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CustomInv",Description:false},
      {Name : "TransferType",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "TransferType",Description:false},
      {Name : "DeleteInd",Type:"Boolean",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "DeleteInd",Description:false},
      {Name : "CheckCustom",Type:"Boolean",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CheckCustom",Description:false},
      {Name : "BagNo",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "BagNo",Description:false},
      {Name : "Agent",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Agent",Description:false},
      {Name : "PortLoad",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "PortLoad",Description:false},
      {Name : "TransNo",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "TransNo",Description:false},
      {Name : "Freight",Type:"Decimal",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Freight",Description:false},
      {Name : "Service",Type:"Decimal",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Service",Description:false},
      {Name : "Transport",Type:"Decimal",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Transport",Description:false},
      {Name : "Others",Type:"Decimal",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Others",Description:false},
      {Name : "Overdue",Type:"Boolean",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Overdue",Description:false},
      {Name : "ReturnStatus",Type:"Boolean",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ReturnStatus",Description:false},
      {Name : "CropDate",Type:"Boolean",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CropDate",Description:false},
      {Name : "CloseStatus",Type:"Boolean",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CloseStatus",Description:false},
      {Name : "ArrivalStatus",Type:"Boolean",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ArrivalStatus",Description:false},
      {Name : "RefQueueNo",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "RefQueueNo",Description:false},
      {Name : "EarliestDate",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "EarliestDate",Description:false},
      {Name : "DemmurageDate",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "DemmurageDate",Description:false},
      {Name : "CreatedOn",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CreatedOn",Description:false},
      {Name : "CreatedBy",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CreatedBy",Description:false},
      {Name : "ChangedOn",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ChangedOn",Description:false},
      {Name : "ChangedBy",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ChangedBy",Description:false},
      {Name : "GroupQm",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "GroupQm",Description:false},
      {Name : "DepartFrom",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "DepartFrom",Description:false},
      {Name : "DepartTo",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "DepartTo",Description:false},
      {Name : "Remark",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Remark",Description:false},
    ]

    
    const QueueHeader = [
      {Name : "Queue",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Queue",Description:false},
      {Name : "CompanyCode",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:true,Label : "Company Code",Description:"CompanyName"},
      {Name : "Plant",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:true,Label : "Plant",Description:"PlantName"},
      {Name : "QueueType",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:true,Label : "Queue Type",Description:"QueueTypeDesc"},
      {Name : "QueueDate",Type:"String",require:true,Field : "Date",Visible : true,ValueHelp:false,Label : "Queue Date",Description:false},
      {Name : "QueueTime",Type:"Time",require:true,Field : "Time",Visible : true,ValueHelp:false,Label : "Queue Time From",Description:false},
      {Name : "Shipcond",Type:"String",require:false,Field : "Text",Visible : true,ValueHelp:true,Label : "Shipcond",Description:"ShipcondDesc"},
      {Name : "TransportGrp",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "TransportGrp",Description:"TransportGrpDesc"},
      {Name : "VehicleName",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:false,Label : "ทะเบียนรถ",Description:false},
      {Name : "Supplier",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:true,Label : "รหัสคู่ค้า",Description:false},
      {Name : "Customer",Type:"String",require:true,Field : "Text",Visible : true,ValueHelp:true,Label : "รหัสคู่ค้า",Description:false},
      {Name : "CreatedBy",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CreatedBy",Description:false},
      {Name : "Shipto",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Shipto",Description:false},
      {Name : "Status",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "Status",},
      {Name : "StatusColor",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "StatusColor",Description:false},
      {Name : "CompanyName",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CompanyName",Description:false},
      {Name : "QueueTypeDesc",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "QueueTypeDesc",Description:false},
      {Name : "ShipcondDesc",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ShipcondDesc",Description:false},
      {Name : "SupplierName",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "SupplierName",Description:false},
      {Name : "CustomerName",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "CustomerName",Description:false},
      {Name : "ShiptoName",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ShiptoName",Description:false},
      {Name : "PlantName",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "PlantName",Description:false},
      {Name : "TransportGrpDesc",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "TransportGrpDesc",Description:false},
      {Name : "ActionCode",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ActionCode",Description:false},
      {Name : "ActionCodeDes",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "ActionCodeDes",Description:false},
      {Name : "InspecType",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "InspecType",Description:false},
      {Name : "InspecTypeDes",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "InspecTypeDes",Description:false},
    ]



    const QueueItem = [
      { Name: "Queue", width: "5rem",require:false, Label: "Queue", Type:"String",valueHelp:false,Visible:false},
      { Name: "WasteNo", width: "5rem",require:false, Label: "WasteNo", Type:"String",valueHelp:false,Visible:false},
      { Name: "MaterialGroup", width: "5rem",require:false, Label: "MaterialGroup", Type:"String",valueHelp:false,Visible:false},
      { Name: "MatGroupDes", width: "5rem",require:false, Label: "MatGroupDes", Type:"String",valueHelp:false,Visible:false},
      { Name: "MaterialDes", width: "5rem",require:false, Label: "MaterialDes", Type:"String",valueHelp:false,Visible:false},

    ]

    const CreateQueueList = [
      { Name: "Queue", width: "5rem",require:false, Label: "Queue", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "QueueItems", width: "5rem",require:false, Label: "QueueItems", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "PurDoc", width: "5rem",require:false, Label: "PurDoc", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "PurItem", width: "5rem",require:false, Label: "PurItem", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "DeliveryDate", width: "5rem",require:false, Label: "DeliveryDate", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "RefInvoice", width: "5rem",require:false, Label: "RefInvoice", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "Supplier", width: "5rem",require:false, Label: "Supplier", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "SONo", width: "5rem",require:false, Label: "SONo", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "SOItem", width: "5rem",require:false, Label: "SOItem", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "DONo", width: "5rem",require:false, Label: "DONo", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "DOItem", width: "5rem",require:false, Label: "DOItem", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "Usage", width: "5rem",require:false, Label: "Usage", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "CustomerNo", width: "5rem",require:false, Label: "CustomerNo", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "ShiptoNo", width: "5rem",require:false, Label: "ShiptoNo", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "Batch", width: "5rem",require:false,require:true, Label: "Batch", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "Order", width: "5rem",require:false, Label: "Order", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "OrderType", width: "5rem",require:false, Label: "OrderType", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "ReservationNo", width: "5rem",require:false, Label: "ReservationNo", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "ReservationItem", width: "5rem",require:false, Label: "ReservationItem", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "RecPlant", width: "5rem",require:false, Label: "RecPlant", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "RecSloc", width: "5rem",require:false, Label: "RecSloc", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "MoveType", width: "5rem",require:false, Label: "MoveType", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "SpecialStock", width: "5rem",require:false, Label: "SpecialStock", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "Notification", width: "5rem",require:false, Label: "Notification", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "NotificationType", width: "5rem",require:false, Label: "NotificationType", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "Object", width: "5rem",require:false, Label: "Object", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "SORef", width: "5rem",require:false, Label: "SORef", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "SOItemRef", width: "5rem",require:false, Label: "SOItemRef", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "ExDoc", width: "5rem",require:false, Label: "ExDoc", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "MaterialItem", width: "5rem", Label: "MaterialItem", Type:"String",valueHelp:false,Visible:false,Edited:false},
      { Name: "Material", width: "15rem",require:false, Label: "Material", Type:"String",valueHelp:true,Visible:true,Edited:true},
      { Name: "Customer", width: "10rem",require:false, Label: "Customer", Type: "String",valueHelp:true ,Visible:false,Edited:false},
      { Name: "Quantity",require:true, width: "10rem", Label: "Quantity", Type: "Decimal",valueHelp:false,Visible:true ,Edited:true},
      { Name: "BaseUnit",require:true, width: "10rem", Label: "BaseUnit", Type: "String",valueHelp:true,Visible:true,Edited:true },
      { Name: "Plant", width: "10rem",require:false, Label: "Plant", Type: "String",valueHelp:true ,Visible:false,Edited:false},
      { Name: "ReqDate", width: "5rem",require:false, Label: "ReqDate", Type:"String",valueHelp:false,Visible:false,Edited:false},
      // { Name: "Pallet", width: "5rem",require:false, Label: "Pallet", Type:"Decimal",valueHelp:false,Visible:false},
      // { Name: "PalletQty", width: "5rem",require:false, Label: "PalletQty", Type:"Decimal",valueHelp:false,Visible:false},
      { Name: "CostCenter", width: "5rem",require:false, Label: "CostCenter", Type:"String",valueHelp:false,Visible:false},
      { Name: "Owner", width: "5rem",require:false, Label: "Owner", Type:"String",valueHelp:false,Visible:false},
      { Name: "DocNote", width: "5rem",require:false, Label: "DocNote", Type:"String",valueHelp:false,Visible:false},
      // { Name: "PreCheck", width: "5rem", Label: "PreCheck", Type:"Boolean",valueHelp:false,Visible:false},
      // { Name: "PostCheck", width: "5rem", Label: "PostCheck", Type:"Boolean",valueHelp:false,Visible:false},
      // { Name: "Confirmitem", width: "5rem", Label: "Confirmitem", Type:"String",valueHelp:false,Visible:false},
      // { Name: "ConfirmTime", width: "5rem", Label: "ConfirmTime", Type:"String",valueHelp:false,Visible:false},
      // { Name: "Repallet", width: "5rem", Label: "Repallet", Type:"Boolean",valueHelp:false,Visible:false},
      // { Name: "Sticker", width: "5rem", Label: "Sticker", Type:"Boolean",valueHelp:false,Visible:false},
      // { Name: "Hold", width: "5rem", Label: "Hold", Type:"String",valueHelp:false,Visible:false},
      { Name: "Remark", width: "5rem", Label: "Remark", Type:"String",valueHelp:false,Visible:false},
      { Name: "CreatedOn", width: "5rem", Label: "CreatedOn", Type:"String",valueHelp:false,Visible:false},
      { Name: "CreatedBy", width: "5rem", Label: "CreatedBy", Type:"String",valueHelp:false,Visible:false},
      { Name: "ChangedOn", width: "5rem", Label: "ChangedOn", Type:"String",valueHelp:false,Visible:false},
      { Name: "ChangedBy", width: "5rem", Label: "ChangedBy", Type:"String",valueHelp:false,Visible:false},
      // { Name: "Overdue", width: "5rem", Label: "Overdue", Type:"Boolean",valueHelp:false,Visible:false},
      // { Name: "Subcontract", width: "5rem", Label: "Subcontract", Type:"Boolean",valueHelp:false,Visible:false},


    
    ]



    const DetailHeader = [
      // { Label: "Company Code", Path: "CompanyCode",Name: "CompanyCode",Type:"String", ValueHelp:true,Visible:true,require:true,Field : "Text",Data:false,Description:"CompanyName"},
      { Label: "Queue Date", Path: "QueueDate", Name: "QueueDate", Type: "Date", ValueHelp:false,Visible:true,require:true ,Field :"Date",Data:true,Description:false },
      { Label: "เวลาถึงโรงงาน", Path: "QueueTime",Name: "QueueTime", Type: "Time", ValueHelp:false,Visible:true,require:true ,Field :"Time",Data:true,Description:false },
      { Label: "เวลาถึงลูกค้า", Path: "QueueTimeTo",Name: "QueueTimeTo", Type: "Time", ValueHelp:false,Visible:true,require:true,Field : "Time",Data:true,Description:false },
      { Label: "รหัสคู่ค้า", Path: "Supplier",Name: "Supplier",Type:"String", ValueHelp:true,Visible:true ,require:true ,Field : "Text",Data:true,Description:"SupplierName"},
      { Label: "รหัสคู่ค้า", Path: "Customer",Name: "Customer",Type:"String", ValueHelp:true,Visible:true ,require:true,Field : "Text",Data:true,Description:"CustomerName"},
      { Label: "Depart From", Path: "DepartFrom",Name: "DepartFrom",Type:"String", ValueHelp:true,Visible:true,require:true ,Field : "Text",Data:true,Description:false},
      { Label: "Depart To", Path: "DepartTo",Name: "DepartTo",Type:"String", ValueHelp:true,Visible:true ,require:true,Field : "Text",Data:true,Description:false},
      // { Label: "ประเภทรถ", Path: "VehicleType" , Name: "VehicleType",Type:"String", ValueHelp:false,Visible:true},
      { Label: "ทะเบียนรถ", Path: "VehicleName", Name: "VehicleName",Type:"String", ValueHelp:false,Visible:true ,require:true,Field : "Text" ,Data:true,Description:false},
      { Label: "พนักงานขับรถ", Path: "Agent", Name: "Agent",Type:"String", ValueHelp:false,Visible:true,require:true,Field : "Text" ,Data:true,Description:false },

      { Label: "หมายเหตุ", Path: "Remark", Name: "Remark",Type:"String", ValueHelp:false,Visible:true,require:false,Field : "LongText" ,Data:true,Description:false }
    ]

      const QueueForm = [
      { Label: "Company Code", Path: "CompanyCode",Name: "CompanyCode",Type:"String", ValueHelp:true,Visible:true,require:true,Field : "Text",Data:false,Description:"CompanyName",Edited:true},
      { Label: "Queue Type", Path: "QueueType",Name: "QueueType",Type:"String", ValueHelp:true,Visible:true,require:true,Field : "Text",Data:true,Description:"QueueTypeDesc",Edited:true},
      { Label: "Plant", Path: "Plant",Name: "Plant",Type:"String", ValueHelp:true,Visible:true,require:true,Field : "Text",Data:true,Description:"PlantName",Edited:true},
      { Label: "Shipcond", Path: "Shipcond",Name: "Shipcond",Type:"String", ValueHelp:true,Visible:true,require:true,Field : "Text",Data:true,Description:"ShipcondDesc",Edited:true},
      { Label: "Queue Date", Path: "QueueDate", Name: "QueueDate", Type: "Date", ValueHelp:false,Visible:true,require:true ,Field :"Date",Data:true,Description:false,Edited:true},
      { Label: "เวลาถึงโรงงาน", Path: "QueueTime",Name: "QueueTime", Type: "Time", ValueHelp:false,Visible:true,require:true ,Field :"Time",Data:true,Description:false,Edited:true},
      { Label: "เวลาถึงลูกค้า", Path: "QueueTimeTo",Name: "QueueTimeTo", Type: "Time", ValueHelp:false,Visible:true ,require:true,Field : "Time",Data:true,Description:false,Edited:true},
      { Label: "รหัสคู่ค้า", Path: "Supplier",Name: "Supplier",Type:"String", ValueHelp:true,Visible:true,require:true ,Field : "Text",Data:true,Description:"SupplierName",Edited:true},
      { Label: "รหัสคู่ค้า", Path: "Customer",Name: "Customer",Type:"String", ValueHelp:true,Visible:true ,require:true,Field : "Text",Data:true,Description:"CustomerName",Edited:true},
      { Label: "Depart From", Path: "DepartFrom",Name: "DepartFrom",Type:"String", ValueHelp:true,Visible:true,require:false ,Field : "Text",Data:true,Description:false,Edited:true},
      { Label: "Depart To", Path: "DepartTo",Name: "DepartTo",Type:"String", ValueHelp:true,Visible:true ,require:false,Field : "Text",Data:true,Description:false,Edited:true},
      { Label: "ทะเบียนรถ", Path: "VehicleName", Name: "VehicleName",Type:"String", ValueHelp:false,Visible:true,require:false,Field : "Text" ,Data:true,Description:false ,Edited:true},
      { Label: "พนักงานขับรถ", Path: "Agent", Name: "Agent",Type:"String", ValueHelp:false,Visible:true,require:false,Field : "Text" ,Data:true,Description:false ,Edited:true},

      // {Name : "InspecType",Type:"String",require:false,Field : "Text",Visible : false,ValueHelp:false,Label : "InspecType",Description:false},
      { Label: "ประเภทแผนตรวจ", Path: "InspecType", Name: "InspecType",Type:"String", ValueHelp:true,Visible:true,require:true,Field : "Text" ,Data:false,Description:"InspecTypeDes",Edited:true },

      { Label: "หมายเหตุ", Path: "Remark", Name: "Remark",Type:"String", ValueHelp:false,Visible:true,require:false,Field : "LongText" ,Data:true,Description:false,Edited:true}
    ]

    const QueueTable = [
      { Name: "Material", width: "15rem",require:false, Label: "Material", Type:"String",valueHelp:true,Visible:true,Edited:true,Data:true},
      { Name: "MaterialDes", width: "5rem",require:false, Label: "MaterialDes", Type:"String",valueHelp:false,Visible:true,Edited:false,Data:false},
      { Name: "Quantity",require:true, width: "10rem", Label: "Quantity", Type: "Decimal",valueHelp:false,Visible:true ,Edited:true,Data:true},
      { Name: "BaseUnit",require:true, width: "10rem", Label: "BaseUnit", Type: "String",valueHelp:true,Visible:true,Edited:true,Data:true },
      { Name: "MatGroupDes",require:true, width: "10rem", Label: "Material Group Des", Type: "String",valueHelp:true,Visible:true,Edited:false,Data:false },
      { Name: "WasteNo",require:true, width: "10rem", Label: "Waste No", Type: "String",valueHelp:true,Visible:true,Edited:false,Data:false },
      { Name: "ActionCodeDes",require:true, width: "10rem", Label: "Action Code Des", Type: "String",valueHelp:true,Visible:true,Edited:false,Data:false },
    ]

    
    
    
    return {
        "QueueItem":QueueItem,
        "QueueForm" : QueueForm,
        "HeaderData" : HeaderData,
        "QueueHeader" : QueueHeader,
        "CreateQueueList" : CreateQueueList,
        "DetailHeader": DetailHeader,
        "QueueTable": QueueTable
    };
});