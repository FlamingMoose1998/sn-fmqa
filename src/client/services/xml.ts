type PrimitiveRecord = Record<string, string | number | boolean>;

interface DataDefinitionType {
  table: string,
  recordList: PrimitiveRecord[]
}

export function unloadRecord(table: string, record: PrimitiveRecord): string {
  const xmlString = singleRecordToXmlString(table, record);

  return wrap(xmlString)
}

export function unloadRecords(table: string, recordList: PrimitiveRecord[]){
  const xmlString = multiRecordToXmlString(table, recordList);

  return wrap(xmlString)
}

export function unloadMultipleTables(definitions: DataDefinitionType[]){
  const xmlString = definitions.map(({ table, recordList }) => {
    return multiRecordToXmlString(table, recordList);
  }).join('');

  return wrap(xmlString);
}

function wrap(xmlString: string){
  return `<?xml version="1.0" encoding="UTF-8"?><unload>${xmlString}</unload>`
}


function singleRecordToXmlString(table: string, record: PrimitiveRecord){
  // client side xml creator for unloads - this is not the unload itself but
  // the xml representation of a single record
  const xmlDoc = document.implementation.createDocument('', 'unload', null);
  const tableElement = xmlDoc.createElement(table);
  tableElement.setAttribute('action', 'INSERT_OR_UPDATE')
  xmlDoc.documentElement.appendChild(tableElement); 
  

  for (const field in record){
    const element = xmlDoc.createElement(field);
    element.textContent = record[field].toString();
    tableElement.appendChild(element)
  }

  const serializer = new XMLSerializer();
  const xmlString = serializer.serializeToString(tableElement);
  
  return xmlString;
}

function multiRecordToXmlString(table: string, recordList: PrimitiveRecord[]){
  const xmlStringList = recordList.map(record => singleRecordToXmlString(table, record));

  return xmlStringList.join('');
}


export function downloadXml(filename: string, xmlContent: string){
    const blob = new Blob([xmlContent], { type: 'application/xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
}
