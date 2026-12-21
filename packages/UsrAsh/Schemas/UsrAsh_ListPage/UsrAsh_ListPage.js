define("UsrAsh_ListPage", /**SCHEMA_DEPS*/[]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "MenuItem_ImportFromExcel",
				"values": {
					"clicked": {
						"request": "crt.ImportDataRequest",
						"params": {
							"entitySchemaName": "UsrAsh"
						}
					}
				}
			},
			{
				"operation": "merge",
				"name": "FolderTree",
				"values": {
					"rootSchemaName": "UsrAsh"
				}
			},
			{
				"operation": "merge",
				"name": "Filters",
				"values": {
					"layoutConfig": {
						"alignSelf": "stretch",
						"width": 32
					}
				}
			},
			{
				"operation": "merge",
				"name": "DataTable",
				"values": {
					"columns": [
						{
							"id": "f252f581-0ccf-44ac-b7c9-c00df2ad9919",
							"code": "PDS_UsrName",
							"caption": "#ResourceString(PDS_UsrName)#",
							"dataValueType": 1
						},
						{
							"id": "3b1d6a52-7c4e-4f0a-9a51-1c2e8b7d4a01",
							"code": "PDS_UsrAshStatus",
							"caption": "Status",
							"dataValueType": 10
						},
						{
							"id": "6f2c9e14-2b7a-4c3d-8e5f-2d3f9c8e5b02",
							"code": "PDS_UsrAshPrice",
							"caption": "Price per day, USD",
							"dataValueType": 32
						},
						{
							"id": "9a4e7b36-5d1c-4e2f-b0a7-3e4fad9f6c03",
							"code": "PDS_UsrAshManager",
							"caption": "Manager",
							"dataValueType": 10
						}
					],
					"features": {
						"header": {
							"visible": true
						},
						"rows": {
							"selection": {
								"enable": false,
								"multiple": false
							}
						},
						"columns": {
							"dragAndDrop": true,
							"resizing": true,
							"sorting": true,
							"adding": false
						},
						"editable": {
							"enable": false,
							"itemsCreation": false,
							"floatingEditPanel": false
						}
					}
				}
			},
			{
				"operation": "merge",
				"name": "Dashboards",
				"values": {
					"_designOptions": {
						"entitySchemaName": "UsrAsh",
						"dependencies": [
							{
								"attributePath": "Id",
								"relationPath": "PDS.Id"
							}
						],
						"filters": []
					}
				}
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes",
					"Items",
					"viewModelConfig",
					"attributes"
				],
				"values": {
					"PDS_UsrName": {
						"modelConfig": {
							"path": "PDS.UsrName"
						}
					},
					"PDS_CreatedOn": {
						"modelConfig": {
							"path": "PDS.CreatedOn"
						}
					},
					"PDS_CreatedBy": {
						"modelConfig": {
							"path": "PDS.CreatedBy"
						}
					},
					"PDS_UsrAshStatus": {
					"modelConfig": {
						"path": "PDS.UsrAshStatus"
					}
				},
				"PDS_UsrAshPrice": {
					"modelConfig": {
						"path": "PDS.UsrAshPrice"
					}
				},
				"PDS_UsrAshManager": {
					"modelConfig": {
						"path": "PDS.UsrAshManager"
					}
				},
				"PDS_UsrAshTicketPrice": {
						"modelConfig": {
							"path": "PDS.UsrAshTicketPrice"
						}
					}
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"dataSources",
					"PDS",
					"config"
				],
				"values": {
					"entitySchemaName": "UsrAsh",
					"attributes": {
						"UsrName": {
							"path": "UsrName"
						},
						"CreatedOn": {
							"path": "CreatedOn"
						},
						"CreatedBy": {
							"path": "CreatedBy"
						},
						"UsrAshStatus": {
						"path": "UsrAshStatus"
					},
					"UsrAshPrice": {
						"path": "UsrAshPrice"
					},
					"UsrAshManager": {
						"path": "UsrAshManager"
					},
					"UsrAshTicketPrice": {
							"path": "UsrAshTicketPrice"
						}
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});