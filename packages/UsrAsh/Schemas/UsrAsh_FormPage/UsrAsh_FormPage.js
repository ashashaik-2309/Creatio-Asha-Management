define("UsrAsh_FormPage", /**SCHEMA_DEPS*/[]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/()/**SCHEMA_ARGS*/ {
	return {
		viewConfigDiff: /**SCHEMA_VIEW_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"name": "Tabs",
				"values": {
					"styleType": "default",
					"mode": "tab",
					"bodyBackgroundColor": "primary-contrast-500",
					"selectedTabTitleColor": "auto",
					"tabTitleColor": "auto",
					"underlineSelectedTabColor": "auto",
					"headerBackgroundColor": "auto"
				}
			},
			{
				"operation": "merge",
				"name": "Feed",
				"values": {
					"dataSourceName": "PDS",
					"entitySchemaName": "UsrAsh"
				}
			},
			{
				"operation": "merge",
				"name": "AttachmentList",
				"values": {
					"columns": [
						{
							"id": "483bc6c1-d96f-4302-8bb9-b675d030375f",
							"code": "AttachmentListDS_Name",
							"caption": "#ResourceString(AttachmentListDS_Name)#",
							"dataValueType": 28,
							"width": 200
						}
					]
				}
			},
			{
				"operation": "insert",
				"name": "UsrName",
				"values": {
					"layoutConfig": {
						"column": 1,
						"row": 1,
						"colSpan": 1,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.UsrName",
					"control": "$UsrName"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Price",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrAshPrice_ffb7n34",
					"control": "$PDS_UsrAshPrice_ffb7n34"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "Image",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.ImageInput",
					"label": "$Resources.Strings.PDS_UsrAshImage_b48wb95",
					"value": "$PDS_UsrAshImage_b48wb95"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "YachtNumber",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_UsrAshYachtNumber_p5834ru",
					"control": "$PDS_UsrAshYachtNumber_p5834ru",
					"readonly": true
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "TicketPrice",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 5,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrAshTicketPrice_wd8tq92",
					"control": "$PDS_UsrAshTicketPrice_wd8tq92"
				},
				"parentName": "SideAreaProfileContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Length",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrAshLength_mbe52wk",
					"control": "$PDS_UsrAshLength_mbe52wk"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Captain",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 1,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrAshCaptain_m8vrvb3",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"listActions": [],
					"control": "$PDS_UsrAshCaptain_m8vrvb3",
					"valueDetails": null
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "addRecord_ok61gyc",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_ok61gyc_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "Captain",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "CrewCount",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrAshCrewCount_y2pekff",
					"control": "$PDS_UsrAshCrewCount_y2pekff"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "DriveType",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 2,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrAshDriveType_1dtstql",
					"isAddAllowed": true,
					"showValueAsLink": false,
					"listActions": [],
					"control": "$PDS_UsrAshDriveType_1dtstql",
					"valueDetails": "$DriveType_ValueDetails"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 3
			},
			{
				"operation": "insert",
				"name": "PassangerCount",
				"values": {
					"type": "crt.NumberInput",
					"label": "$Resources.Strings.PDS_UsrAshPassangerCount_une5xvw",
					"control": "$PDS_UsrAshPassangerCount_une5xvw",
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					}
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 4
			},
			{
				"operation": "insert",
				"name": "Status",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 3,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrAshStatus_itkrp60",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"listActions": [],
					"control": "$PDS_UsrAshStatus_itkrp60",
					"valueDetails": "$Status_ValueDetails"
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 5
			},
			{
				"operation": "insert",
				"name": "addRecord_6tm9qvz",
				"values": {
					"code": "addRecord",
					"type": "crt.ComboboxSearchTextAction",
					"icon": "combobox-add-new",
					"caption": "#ResourceString(addRecord_6tm9qvz_caption)#",
					"clicked": {
						"request": "crt.CreateRecordFromLookupRequest",
						"params": {}
					}
				},
				"parentName": "Status",
				"propertyName": "listActions",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Comment",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.Input",
					"label": "$Resources.Strings.PDS_UsrComment_nzoih6x",
					"control": "$PDS_UsrComment_nzoih6x",
					"multiline": true
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 6
			},
			{
				"operation": "insert",
				"name": "Manager",
				"values": {
					"layoutConfig": {
						"column": 2,
						"colSpan": 1,
						"row": 4,
						"rowSpan": 1
					},
					"type": "crt.ComboBox",
					"label": "$Resources.Strings.PDS_UsrAshManager_uwfl7n8",
					"isAddAllowed": true,
					"showValueAsLink": true,
					"listActions": [],
					"control": "$PDS_UsrAshManager_uwfl7n8",
					"valueDetails": null
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 7
			},
			{
				"operation": "insert",
				"name": "Catergories",
				"values": {
					"type": "crt.MultiSelect",
					"label": "#ResourceString(Catergories_label)#",
					"recordId": "$Id",
					"recordRelationColumnName": "UsrAshYacht",
					"selectSchemaName": "UsrAshCategoryInYacht",
					"selectColumnName": "UsrAshCategory",
					"labelPosition": "auto",
					"placeholder": "",
					"tooltip": "",
					"required": false
				},
				"parentName": "GeneralInfoTab",
				"propertyName": "items",
				"index": 1
			}
		]/**SCHEMA_VIEW_CONFIG_DIFF*/,
		viewModelConfigDiff: /**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [
					"attributes"
				],
				"values": {
					"UsrName": {
						"modelConfig": {
							"path": "PDS.UsrName"
						}
					},
					"PDS_UsrAshPrice_ffb7n34": {
						"modelConfig": {
							"path": "PDS.UsrAshPrice"
						}
					},
					"PDS_UsrAshLength_mbe52wk": {
						"modelConfig": {
							"path": "PDS.UsrAshLength"
						}
					},
					"PDS_UsrAshCaptain_m8vrvb3": {
						"modelConfig": {
							"path": "PDS.UsrAshCaptain"
						}
					},
					"PDS_UsrAshCaptain_m8vrvb3_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrAshCrewCount_y2pekff": {
						"modelConfig": {
							"path": "PDS.UsrAshCrewCount"
						}
					},
					"PDS_UsrAshPassangerCount_une5xvw": {
						"modelConfig": {
							"path": "PDS.UsrAshPassangerCount"
						}
					},
					"PDS_UsrAshDriveType_1dtstql": {
						"modelConfig": {
							"path": "PDS.UsrAshDriveType"
						}
					},
					"PDS_UsrAshDriveType_1dtstql_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrAshStatus_itkrp60": {
						"modelConfig": {
							"path": "PDS.UsrAshStatus"
						}
					},
					"PDS_UsrAshStatus_itkrp60_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrAshManager_uwfl7n8": {
						"modelConfig": {
							"path": "PDS.UsrAshManager"
						}
					},
					"PDS_UsrAshManager_uwfl7n8_List": {
						"isCollection": true,
						"modelConfig": {
							"sortingConfig": {
								"default": [
									{
										"columnName": "Name",
										"direction": "asc"
									}
								]
							}
						}
					},
					"PDS_UsrComment_nzoih6x": {
						"modelConfig": {
							"path": "PDS.UsrComment"
						}
					},
					"PDS_UsrAshImage_b48wb95": {
						"modelConfig": {
							"path": "PDS.UsrAshImage"
						}
					},
					"DriveType_ValueDetails": {
						"modelConfig": {
							"path": "PDS.UsrAshDriveTypeDescription"
						}
					},
					"Status_ValueDetails": {
						"modelConfig": {
							"path": "PDS.UsrAshStatusDescription"
						}
					},
					"PDS_UsrAshYachtNumber_p5834ru": {
						"modelConfig": {
							"path": "PDS.UsrAshYachtNumber"
						}
					},
					"Catergories_List_Items_Predefined_Filter": {
						"value": null
					},
					"PDS_UsrAshTicketPrice_wd8tq92": {
						"modelConfig": {
							"path": "PDS.UsrAshTicketPrice"
						}
					}
				}
			},
			{
				"operation": "merge",
				"path": [
					"attributes",
					"Id",
					"modelConfig"
				],
				"values": {
					"path": "PDS.Id"
				}
			}
		]/**SCHEMA_VIEW_MODEL_CONFIG_DIFF*/,
		modelConfigDiff: /**SCHEMA_MODEL_CONFIG_DIFF*/[
			{
				"operation": "merge",
				"path": [],
				"values": {
					"primaryDataSourceName": "PDS"
				}
			},
			{
				"operation": "merge",
				"path": [
					"dataSources"
				],
				"values": {
					"PDS": {
						"type": "crt.EntityDataSource",
						"config": {
							"entitySchemaName": "UsrAsh",
							"attributes": {
								"UsrAshDriveTypeDescription": {
									"path": "UsrAshDriveType.Description",
									"type": "ForwardReference"
								},
								"UsrAshStatusDescription": {
									"path": "UsrAshStatus.Description",
									"type": "ForwardReference"
								}
							}
						},
						"scope": "page"
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{}/**SCHEMA_VALIDATORS*/
	};
});