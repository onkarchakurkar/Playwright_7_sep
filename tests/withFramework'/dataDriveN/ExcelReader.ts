import * as xlsx from "xlsx";

export class ExcelReader{
     static readExcel(filePath: string, sheetName:string){

        //readData from excel file

        const excelFile = xlsx.readFile(filePath);

        //select sheet name
        const sheet = excelFile.Sheets[sheetName];
        
        //convert sheet into Json
        const dataToJson = xlsx.utils.sheet_to_json(sheet);
        return dataToJson;
    }}