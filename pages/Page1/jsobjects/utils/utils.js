export default {
  rows: [],

  getRows() {
    return this.rows;
  },

	genrowid(row) {
		const nextid = this.rows.length + 1;
    this.rows = [...this.rows,
								 {
									rowid:nextid,
									...row
		}];
	},
	
  addRow(newRow) {
		const isDuplicate = this.rows.some(row => row.invno === newRow.invno);
	
		if (isDuplicate) {
			showAlert("A row with this email already exists!", "warning");
			return;
		}
		
		const nextid = this.rows.length + 1;
    this.rows = [...this.rows,
								 {
									rowid:nextid,
									...newRow
		}];
	},
	
	clearRows() {
		//entry_ty.text === "AR" ? insert_ar.run() : insert_ir.run()
		this.rows = [];
    return this.rows
  },
	
	deleteRow(rowId) {
    this.rows = this.rows.filter(row => row.rowid !== rowId);
    return this.rows;
  },
	
}