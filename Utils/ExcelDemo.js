const ExcelJs=require('exceljs');
const {test,expect}=require("@playwright/test");

async function writeData(searchText, replaceText,change, path) {
    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(path);
    const workSheet =workbook.getWorksheet("Sheet1");
    
    let  output = await readData(workSheet, searchText,change);
    console.log(workSheet.getCell(output.row,output.col).value);
    workSheet.getCell(output.row,output.col).value= replaceText
    await workbook.xlsx.writeFile("D:\\Playwright\\ExcelFiles\\DataExcels.xlsx");
    console.log("Post Modification");
    console.log(workSheet.getCell(output.row,output.col).value);


    

}

async function readData(workSheet,searchText,change)
{
    let output = {row:-1 , col:-1};

    workSheet.eachRow((row,rowNumber)=>{
        row.eachCell((cell,colNumber)=>{
            if(cell.value===searchText)
            {
                //console.log(rowNumber,colNumber);
                output.row=rowNumber+change.rowChange;
                output.col=colNumber+change.colChange;
                console.log(output.row, output.col+"=> (Row and ");
                
            }
        })
    })
    return output;
}

writeData("Apple", "500",{rowChange:0, colChange:2},"D:\\Playwright\\ExcelFiles\\DataExcels.xlsx" );
