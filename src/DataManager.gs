const sheetID = '...';
const DataBase = SpreadsheetApp.openById(sheetID);

class DataManager {
  constructor(sheetName) {
    this.shtID = sheetID;
    this.shtName = sheetName;
    this.header = DataBase.getSheetByName(this.shtName).getDataRange().getValues().shift();

    this.row = (data = { ...this.header }) => {
      return this.header.map(header => data[header] || '');
    };

    this.GetData = () => {
      return DataBase.getSheetByName(this.shtName).getDataRange().getValues().map(item => {
        let data = {};
        for (let i = 0; i < this.header.length; i++) {
          data[this.header[i]] = item[i];
        }
        return data;
      }).slice(1);
    };

    this.FindByIndex = (index) => this.GetData().find(i => i.i == index);

    this.Insert = (data) => {
      const rowData = this.row({ i: '=Row()', ...data });
      DataBase.getSheetByName(this.shtName).appendRow(rowData);
      return DataBase.getSheetByName(this.shtName).getLastRow();
    };

    this.Update = (index, updateData) => {
      const data = this.FindByIndex(index);
      Object.assign(data, updateData);
      const rowIndex = this.GetData().findIndex(i => i.i == index) + 2; // +2 because of header and 1-based index
      for (let j = 0; j < this.header.length; j++) {
        DataBase.getSheetByName(this.shtName).getRange(rowIndex, j + 1).setValue(this.header[j] == 'i' ? '=row()' : data[this.header[j]]);
      }
    };

    this.Delete = (index) => {
      const rowIndex = this.GetData().findIndex(i => i.i == index) + 2; 
      if (rowIndex > 1) {
        DataBase.getSheetByName(this.shtName).deleteRow(rowIndex);
        return true;
      }
      return false;
    };
  }
}