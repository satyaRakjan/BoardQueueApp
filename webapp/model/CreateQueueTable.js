sap.ui.define([
    "sap/ui/model/json/JSONModel",
    "sap/ui/Device",
], 
function (JSONModel, Device,) {
    "use strict";
 
    const createQueueForm = [{
        Name : "QueueDate",
        Key : false,
        Type : "Date",
        Filter : false,
        Visible : true,
        ValueHelp:false,
        Label : "Queue Date",
    },{
        Name : "QueueTime",
        Key : false,
        Type : "Time",
        Filter : false,
        Visible : true,
        ValueHelp:false,
        Label : "Queue Time From",
    },{
        Name : "QueueTimeTo",
        Key : false,
        Type : "Time",
        Filter : false,
        Visible : true,
        ValueHelp:false,
        Label : "Queue Time To",
    },
    {
        Name : "Supplier",
        Key : false,
        Type : "Text",
        Filter : false,
        Visible : true,
        ValueHelp:true,
        Label : "รหัสคู่ค้า",
    },
    {
        Name : "VehicleName",
        Key : false,
        Type : "Text",
        Filter : false,
        Visible : true,
        ValueHelp:false,
        Label : "ทะเบียนรถ",
    },{
        Name : "Remark",
        Key : false,
        Type : "LongText",
        Filter : false,
        Visible : true,
        ValueHelp:false,
        Label : "Remark",
    }
    // ,{
    //     Name : "Department",
    //     Key : false,
    //     Type : "ValueHelp",
    //     Filter : false,
    //     Visible : true,
    //     Label : "Department",
    // },{
    //     Name : "DepartmentTo",
    //     Key : false,
    //     Type : "ValueHelp",
    //     Filter : false,
    //     Visible : true,
    //     Label : "Department To:",
    // }
]

    const CreateQueue = [
      { Name: "Queue", width: "5rem", Label: "Queue", Type:"Text",valueHelp:false,Visible:false},
    //   { Name: "CompanyCode", width: "10rem", Label: "Company Code", Type: "Text",valueHelp:false,Visible:true },
      { Name: "Plant", width: "10rem", Label: "Plant", Type: "Text",valueHelp:true ,Visible:false},
      { Name: "QueueType", width: "10rem", Label: "Queue Type", Type: "Text" ,valueHelp:true,Visible:false},
      { Name: "QueueDate", width: "10rem", Label: "Queue Date", Type: "Date",valueHelp:false ,Visible:false},
      { Name: "QueueTime", width: "10rem", Label: "Queue Time", Type: "Time",valueHelp:false ,Visible:false},
      { Name: "QueueTimeTo", width: "10rem", Label: "Queue Time To", Type: "Time",valueHelp:false,Visible:false },
    //   { Name: "LoadDate", width: "10rem", Label: "Load Date", Type: "Date",valueHelp:false ,Visible:false },
    //   { Name: "ShipCond", width: "10rem", Label: "Shipping Condition", Type: "Text",valueHelp:true ,Visible:false},
    //   { Name: "TransportGrp", width: "10rem", Label: "Transport Group", Type: "Text",valueHelp:false,Visible:false },
      { Name: "VehicleName", width: "10rem", Label: "Vehicle Name", Type: "Text",valueHelp:false },
    //   { Name: "Supplier", width: "10rem", Label: "Supplier", Type: "Text",valueHelp:true,Visible:true },
      { Name: "Customer", width: "10rem", Label: "Customer", Type: "Text",valueHelp:true ,Visible:false},
    //   { Name: "ETADate", width: "10rem", Label: "ETA Date", Type: "Date",valueHelp:false ,Visible:false},
    //   { Name: "ETDDate", width: "10rem", Label: "ETD Date", Type: "Date" ,valueHelp:false,Visible:false},
    //   { Name: "RefDocNo", width: "10rem", Label: "Reference Document", Type: "Text",valueHelp:false ,Visible:false},
    //   { Name: "RefDocDate", width: "10rem", Label: "Reference Document Date", Type: "Date" ,valueHelp:false,Visible:false},
    //   { Name: "CountryOrigin", width: "10rem", Label: "Country Origin", Type: "Text",valueHelp:false ,Visible:false},
    //   { Name: "CountryDes", width: "10rem", Label: "Country Description", Type: "Text",valueHelp:false ,Visible:false},
    //   { Name: "PortOrigin", width: "10rem", Label: "PortOrigin", Type: "Text",valueHelp:false ,Visible:false},
    //   { Name: "PortDes", width: "10rem", Label: "Port Description", Type: "Text" ,valueHelp:false,Visible:false},
    //   { Name: "BookingCode", width: "10rem", Label: "Booking Code", Type: "Text",valueHelp:false ,Visible:false},
    //   { Name: "ContainerNo", width: "10rem", Label: "Container No", Type: "Text",valueHelp:false ,Visible:false},
    //   { Name: "ContainerWeight", width: "10rem", Label: "Container Weight", Type: "Decimal" ,valueHelp:false,Visible:false},
    //   { Name: "SealNo", width: "10rem", Label: "Seal No", Type: "Text" ,valueHelp:false,Visible:false},
    //   { Name: "TankNo", width: "10rem", Label: "Tank No", Type: "Text",valueHelp:false,Visible:false },
    //   { Name: "TagID", width: "10rem", Label: "Tag ID", Type: "Text",valueHelp:false,Visible:false },
    //   { Name: "Cyyard", width: "10rem", Label: "Cyyard", Type: "Text" ,valueHelp:false,Visible:false},
    //   { Name: "Paperless", width: "10rem", Label: "Paperless", Type: "Text",valueHelp:false },
    //   { Name: "DepartFrom", width: "10rem", Label: "Department From", Type: "Text",valueHelp:true },
    //   { Name: "DepartTo", width: "10rem", Label: "Department To", Type: "Text" ,valueHelp:true},
      { Name: "Remark", width: "10rem", Label: "Remark", Type: "Text",valueHelp:false,Visible:false},
      { Name: "Material", width: "10rem", Label: "Material", Type: "Text",valueHelp:false,Visible:true },
    //   { Name: "MaterialDesc", width: "10rem", Label: "Material", Type: "Text",valueHelp:false,Visible:true },
    { Name: "Quantity", width: "10rem", Label: "Quantity", Type: "Decimal",valueHelp:false,Visible:true },
    { Name: "BaseUnit", width: "10rem", Label: "BaseUnit", Type: "Text",valueHelp:false,Visible:true },
    { Name: "Material", width: "10rem", Label: "Material", Type: "Text",valueHelp:false,Visible:true },

        
    //   { Name: "DeliveryDate", width: "10rem", Label: "Delivery Date", Type: "Date" },
    //   { Name: "PurDoc", width: "10rem", Label: "Purchasing Document", Type: "Text" },
    //   { Name: "PurItem", width: "10rem", Label: "Purchase Item", Type: "Text" },
    //   { Name: "Quantity", width: "10rem", Label: "Quantity", Type: "Decimal" },
    //   { Name: "BaseUnit", width: "10rem", Label: "Base Unit", Type: "Text" },
    //   { Name: "Material", width: "10rem", Label: "Material", Type: "Text" },
    //   { Name: "SONo", width: "10rem", Label: "Sales Order No", Type: "Text" },
    //   { Name: "SOItem", width: "10rem", Label: "Sales Order Item", Type: "Text" },
    //   { Name: "Usage", width: "10rem", Label: "Usage", Type: "Text" },
    //   { Name: "Shipto", width: "10rem", Label: "Ship-to Party", Type: "Text" },
    //   { Name: "Reser", width: "10rem", Label: "Reservation", Type: "Text" },
    //   { Name: "ReserItem", width: "10rem", Label: "Reservation Item", Type: "Text" },
    //   { Name: "ReceivPlant", width: "10rem", Label: "Receiving Plant", Type: "Text" },
    //   { Name: "ReceivSloc", width: "10rem", Label: "Receiving Storage Location", Type: "Text" },
    //   { Name: "Notification", width: "10rem", Label: "Notification", Type: "Text" },
    //   { Name: "NotiType", width: "10rem", Label: "Notification Type", Type: "Text" },
    //   { Name: "NotiSONo", width: "10rem", Label: "Notification Sales Order No", Type: "Text" },
    //   { Name: "NotiSOItem", width: "10rem", Label: "Notification Sales Order Item", Type: "Text" },
    //   { Name: "CarrierType", width: "10rem", Label: "Carrier Type", Type: "Text" },
    //   { Name: "InvoiceNo", width: "10rem", Label: "Invoice No", Type: "Text" },
    //   { Name: "RefQueue", width: "10rem", Label: "Reference Queue", Type: "Text" },
    //   { Name: "CropDate", width: "10rem", Label: "Crop Date", Type: "Date" },

    //   { Name: "Batch", width: "10rem", Label: "Batch", Type: "Text" }
    
    ]
    

    return {
        "createQueueForm" : createQueueForm,
        "CreateQueue" : CreateQueue
    };
});