define("UsrAsh_FormPage", /**SCHEMA_DEPS*/["@creatio-devkit/common"]/**SCHEMA_DEPS*/, function/**SCHEMA_ARGS*/(sdk)/**SCHEMA_ARGS*/ {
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
				"name": "Button_Actions",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_Actions_caption)#",
					"iconPosition": "left-icon",
					"icon": "actions-button-icon",
					"menuItems": [],
					"clickMode": "menu"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MenuItem_df8a370",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(MenuItem_df8a370_caption)#",
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "UsrYachtAvgTicketPrice",
							"processRunType": "ForTheSelectedPage",
							"saveAtProcessStart": true,
							"showNotification": true,
							"recordIdProcessParameterName": "YachtId"
						}
					}
				},
				"parentName": "Button_Actions",
				"propertyName": "menuItems",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "MenuItem_YachtService",
				"values": {
					"type": "crt.MenuItem",
					"caption": "#ResourceString(MenuItem_YachtService_caption)#",
					"icon": "send-test-email-icon",
					"clicked": {
						"request": "usr.RunWebServiceRequest"
					}
				},
				"parentName": "Button_Actions",
				"propertyName": "menuItems",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "PushMeButton",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(PushMeButton_caption)#",
					"color": "outline",
					"iconPosition": "left-icon",
					"icon": "copilot-rewrite-friendly-icon",
					"clicked": {
						"request": "usr.PushButtonRequest"
					},
					"clickMode": "default"
				},
				"parentName": "ActionButtonsContainer",
				"propertyName": "items",
				"index": 1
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
				"name": "CaptainEmail",
				"values": {
					"layoutConfig": {
						"column": 1,
						"colSpan": 1,
						"row": 5,
						"rowSpan": 1
					},
					"type": "crt.EmailInput",
					"label": "Captain email",
					"control": "$CaptainEmail",
					"readonly": true
				},
				"parentName": "GeneralInfoTabContainer",
				"propertyName": "items",
				"index": 8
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
			},
			{
				"operation": "insert",
				"name": "RentalsTab",
				"values": {
					"type": "crt.TabContainer",
					"items": [],
					"caption": "Rentals",
					"iconPosition": "only-text"
				},
				"parentName": "Tabs",
				"propertyName": "items",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "YachtRentalsPanel",
				"values": {
					"type": "crt.ExpansionPanel",
					"tools": [],
					"items": [],
					"title": "Yacht rentals",
					"toggleType": "default",
					"togglePosition": "before",
					"expanded": true,
					"labelColor": "auto",
					"fullWidthHeader": false,
					"titleWidth": 20,
					"padding": {
						"top": "small",
						"bottom": "small",
						"left": "none",
						"right": "none"
					}
				},
				"parentName": "RentalsTab",
				"propertyName": "items",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "YachtRentalsAddButton",
				"values": {
					"type": "crt.Button",
					"caption": "",
					"icon": "add-button-icon",
					"iconPosition": "only-icon",
					"size": "medium",
					"clickMode": "default",
					"clicked": {
						"request": "usr.AddYachtRentalRequest"
					}
				},
				"parentName": "YachtRentalsPanel",
				"propertyName": "tools",
				"index": 0
			},
			{
				"operation": "insert",
				"name": "Button_3wsz75h",
				"values": {
					"type": "crt.Button",
					"caption": "#ResourceString(Button_3wsz75h_caption)#",
					"iconPosition": "only-text",
					"clicked": {
						"request": "crt.RunBusinessProcessRequest",
						"params": {
							"processName": "UsrAddYachtRentals",
							"processRunType": "ForTheSelectedPage",
							"saveAtProcessStart": true,
							"showNotification": true,
							"recordIdProcessParameterName": "YachtId"
						}
					},
					"clickMode": "default"
				},
				"parentName": "YachtRentalsPanel",
				"propertyName": "tools",
				"index": 1
			},
			{
				"operation": "insert",
				"name": "YachtRentalsRefreshButton",
				"values": {
					"type": "crt.Button",
					"caption": "",
					"icon": "reload-button-icon",
					"iconPosition": "only-icon",
					"size": "medium",
					"clickMode": "default",
					"clicked": {
						"request": "crt.LoadDataRequest",
						"params": {
							"config": {
								"loadType": "reload"
							},
							"dataSourceName": "YachtRentalsGridDS"
						}
					}
				},
				"parentName": "YachtRentalsPanel",
				"propertyName": "tools",
				"index": 2
			},
			{
				"operation": "insert",
				"name": "YachtRentalsGrid",
				"values": {
					"type": "crt.DataGrid",
					"layoutConfig": {
						"colSpan": 2,
						"column": 1,
						"row": 1,
						"rowSpan": 6
					},
					"features": {
						"rows": {
							"selection": {
								"enable": true,
								"multiple": true
							}
						},
						"editable": {
							"enable": false,
							"itemsCreation": false,
							"floatingEditPanel": false
						}
					},
					"items": "$YachtRentalsGrid",
					"primaryColumnName": "YachtRentalsGridDS_Id",
					"columns": [
						{
							"id": "6f1c2b1e-0a41-4c55-9a51-1b2c3d4e5f01",
							"code": "YachtRentalsGridDS_UsrRentalStart",
							"caption": "Rental start",
							"dataValueType": 7
						},
						{
							"id": "6f1c2b1e-0a41-4c55-9a51-1b2c3d4e5f02",
							"code": "YachtRentalsGridDS_UsrRentalEnd",
							"caption": "Rental end",
							"dataValueType": 7
						},
						{
							"id": "6f1c2b1e-0a41-4c55-9a51-1b2c3d4e5f03",
							"code": "YachtRentalsGridDS_UsrCustomer",
							"caption": "Customer",
							"dataValueType": 10
						},
						{
							"id": "6f1c2b1e-0a41-4c55-9a51-1b2c3d4e5f04",
							"code": "YachtRentalsGridDS_UsrManager",
							"caption": "Manager",
							"dataValueType": 10
						},
						{
							"id": "6f1c2b1e-0a41-4c55-9a51-1b2c3d4e5f05",
							"code": "YachtRentalsGridDS_UsrTotalPriceUSD",
							"caption": "Total price, USD",
							"dataValueType": 32
						},
						{
							"id": "6f1c2b1e-0a41-4c55-9a51-1b2c3d4e5f06",
							"code": "YachtRentalsGridDS_UsrComment",
							"caption": "Comment",
							"dataValueType": 28
						}
					],
					"placeholder": false,
					"fitContent": true
				},
				"parentName": "YachtRentalsPanel",
				"propertyName": "items",
				"index": 0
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
						},
						"validators": {
							"MySuperValidator": {
								"type": "usr.YTValidator",
								"params": {
									"settingCode": "UsrAshYachtMinPrice",
									"message": "#ResourceString(PriceCannotBeLess)#"
								}
							},
							"PriceMaxValidator": {
								"type": "usr.MaxValueValidator",
								"params": {
									"maxValue": 100000,
									"message": "Price per day must be lower than 100000"
								}
							}
						}
					},
					"PDS_UsrAshLength_mbe52wk": {
						"modelConfig": {
							"path": "PDS.UsrAshLength"
						},
						"validators": {
							"MySuperValidator": {
								"type": "usr.YTValidator",
								"params": {
									"settingCode": "UsrYachtMinLength",
									"message": "#ResourceString(LengthCannotBeLess)#"
								}
							},
							"LengthMaxValidator": {
								"type": "usr.MaxValueValidator",
								"params": {
									"maxValue": 5000,
									"message": "Length must be shorter than 5000"
								}
							}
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
						},
						"validators": {
							"required": {
								"type": "crt.Required"
							}
						}
					},
					"PDS_UsrAshImage_b48wb95": {
						"modelConfig": {
							"path": "PDS.UsrAshImage"
						}
					},
					"CaptainEmail": {
						"modelConfig": {
							"path": "PDS.UsrAshCaptainEmail"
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
					},
					"YachtRentalsGrid": {
						"isCollection": true,
						"modelConfig": {
							"path": "YachtRentalsGridDS",
							"sortingConfig": {
								"default": [
									{
										"direction": "asc",
										"columnName": "UsrRentalStart"
									}
								]
							}
						},
						"viewModelConfig": {
							"attributes": {
								"YachtRentalsGridDS_UsrRentalStart": {
									"modelConfig": {
										"path": "YachtRentalsGridDS.UsrRentalStart"
									}
								},
								"YachtRentalsGridDS_UsrRentalEnd": {
									"modelConfig": {
										"path": "YachtRentalsGridDS.UsrRentalEnd"
									}
								},
								"YachtRentalsGridDS_UsrCustomer": {
									"modelConfig": {
										"path": "YachtRentalsGridDS.UsrCustomer"
									}
								},
								"YachtRentalsGridDS_UsrManager": {
									"modelConfig": {
										"path": "YachtRentalsGridDS.UsrManager"
									}
								},
								"YachtRentalsGridDS_UsrTotalPriceUSD": {
									"modelConfig": {
										"path": "YachtRentalsGridDS.UsrTotalPriceUSD"
									}
								},
								"YachtRentalsGridDS_UsrComment": {
									"modelConfig": {
										"path": "YachtRentalsGridDS.UsrComment"
									}
								},
								"YachtRentalsGridDS_Id": {
									"modelConfig": {
										"path": "YachtRentalsGridDS.Id"
									}
								}
							}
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
					"primaryDataSourceName": "PDS",
					"dependencies": {
						"YachtRentalsGridDS": [
							{
								"attributePath": "UsrYacht",
								"relationPath": "PDS.Id"
							}
						]
					}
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
								"UsrAshCaptainEmail": {
									"path": "UsrAshCaptain.Email",
									"type": "ForwardReference"
								},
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
					},
					"YachtRentalsGridDS": {
						"type": "crt.EntityDataSource",
						"scope": "viewElement",
						"config": {
							"entitySchemaName": "UsrYachtRental",
							"attributes": {
								"UsrRentalStart": {
									"path": "UsrRentalStart"
								},
								"UsrRentalEnd": {
									"path": "UsrRentalEnd"
								},
								"UsrCustomer": {
									"path": "UsrCustomer"
								},
								"UsrManager": {
									"path": "UsrManager"
								},
								"UsrTotalPriceUSD": {
									"path": "UsrTotalPriceUSD"
								},
								"UsrComment": {
									"path": "UsrComment"
								}
							}
						}
					}
				}
			}
		]/**SCHEMA_MODEL_CONFIG_DIFF*/,
		handlers: /**SCHEMA_HANDLERS*/[
			{
				/* "+" on Yacht rentals: open the rental mini page as a centered popup, linked to this yacht. */
				request: "usr.AddYachtRentalRequest",
				handler: async (request, next) => {
					const yachtId = await request.$context.Id;
					await sdk.HandlerChainService.instance.process({
						type: "crt.OpenPageRequest",
						$context: request.$context,
						schemaName: "UsrYachtRental_MiniPage",
						modelInitConfigs: [{
							action: "add",
							defaultValues: [{ attributeName: "UsrYacht", value: yachtId }]
						}],
						scopes: [...(request.scopes || [])]
					});
					return next?.handle(request);
				}
			},
			{
				/* Opening an existing Yacht rental row: use the same centered mini page. */
				request: "crt.UpdateRecordRequest",
				handler: async (request, next) => {
					if (request.entityName === "UsrYachtRental" || request.itemsAttributeName === "YachtRentalsGrid") {
						await sdk.HandlerChainService.instance.process({
							type: "crt.OpenPageRequest",
							$context: request.$context,
							schemaName: "UsrYachtRental_MiniPage",
							modelInitConfigs: [{ action: "edit", recordId: request.recordId }],
							scopes: [...(request.scopes || [])]
						});
						return;
					}
					return next?.handle(request);
				}
			},
			{
				request: "usr.PushButtonRequest",
				/* Implementation of the custom query handler. */
				handler: async (request, next) => {
					console.log("Button works...");
					Terrasoft.showInformation("My button was pressed.");
					var price = await request.$context.PDS_UsrAshPrice_ffb7n34;
					console.log("Price = " + price);
					request.$context.PDS_UsrComment_nzoih6x = "comment from JS code!";
					/* Call the next handler if it exists and return its result. */
					return next?.handle(request);
				}
			},
			{
				request: "crt.HandleViewModelAttributeChangeRequest",
				/* Runs whenever any field value on the page changes. */
				handler: async (request, next) => {
					if ((request.attributeName === "PDS_UsrAshPrice_ffb7n34" ||
       request.attributeName === "PDS_UsrAshPassangerCount_une5xvw") && !request.silent) {
      var price = await request.$context.PDS_UsrAshPrice_ffb7n34;
      var passengers = await request.$context.PDS_UsrAshPassangerCount_une5xvw;
      if (price && passengers > 0) {
          request.$context.PDS_UsrAshTicketPrice_wd8tq92 = price / passengers;
      } else {
          request.$context.PDS_UsrAshTicketPrice_wd8tq92 = 0;   // no division by zero
      }
  }
					if (request.attributeName === "PDS_UsrAshPrice_ffb7n34") {
						let price = await request.$context.PDS_UsrAshPrice_ffb7n34;
						let setting = await new sdk.SysSettingsService().getByCode("MinPriceToRequireYachtComment");
						let minPrice = setting?.value ?? 0;
						if (price > minPrice) {
							request.$context.enableAttributeValidator("PDS_UsrComment_nzoih6x", "required");
						} else {
							request.$context.disableAttributeValidator("PDS_UsrComment_nzoih6x", "required");
						}
					}
					return next?.handle(request);
				}
			},
			{
				request: "usr.RunWebServiceRequest",
				/* Calls UsrYachtService to get the average price of Operational yachts with the same drive type. */
				handler: async (request, next) => {
					console.log("Run web service button works...");
					/* Drive type is a lookup: read the object, then take its value (the Id). */
					var driveTypeObject = await request.$context.PDS_UsrAshDriveType_1dtstql;
					var driveTypeId = "";
					if (driveTypeObject) {
						driveTypeId = driveTypeObject.value;
					}
					/* Create an instance of the HTTP client from @creatio-devkit/common. */
					const httpClientService = new sdk.HttpClientService();
					/* Build the request URL: <base url>/rest/<service>/<method>. */
					const baseUrl = Terrasoft.utils.uri.getConfigurationWebServiceBaseUrl();
					const transferName = "rest";
					const serviceName = "UsrYachtService";
					const methodName = "GetAvgPriceByDriveTypeId";
					const endpoint = Terrasoft.combinePath(baseUrl, transferName, serviceName, methodName);
					/* Request parameters. */
					var params = {
						driveTypeId: driveTypeId
					};
					/* Send a POST HTTP request. The HTTP client converts the response from JSON to an object automatically. */
					const response = await httpClientService.post(endpoint, params);
					const avgPrice = response.body.GetAvgPriceByDriveTypeIdResult;
					console.log("response avg price = " + avgPrice);
					/* Show the result on screen: -1 means no drive type was selected. */
					if (avgPrice === -1) {
						Terrasoft.showInformation("Please select a Drive type first.");
					} else {
						Terrasoft.showInformation("Average price of Operational yachts with this drive type: " + avgPrice);
					}
					/* Call the next handler if it exists and return its result. */
					return next?.handle(request);
				}
			}
		]/**SCHEMA_HANDLERS*/,
		converters: /**SCHEMA_CONVERTERS*/{}/**SCHEMA_CONVERTERS*/,
		validators: /**SCHEMA_VALIDATORS*/{
			"usr.YTValidator": {
                validator: function (config) {
                    return async function (control) {
                        let value = control.value;
                        let setting = await new sdk.SysSettingsService().getByCode(config.settingCode);
                        let minValue = setting.value;
                        let valueIsCorrect = value >= minValue;
                        var result;
                        if (valueIsCorrect) {
                            result = null;
                        } else {
                            result = {
                                "usr.YTValidator": {
                                    message: config.message
                                }
                            };
                        }
                        return result;
                    };
                },
                params: [
                    {
                        name: "settingCode"
                    },
                    {
                        name: "message"
                    }
                ],
                async: true
            },
			 "usr.MaxValueValidator": {
                  validator: function (config) {
                      return function (control) {
                          let value = control.value;
                          if (value === null || value === undefined || value === "") {
                              return null;
                          }
                          if (value < config.maxValue) {
                              return null;
                          }
                          return {
                              "usr.MaxValueValidator": {
                                  message: config.message
                              }
                          };
                      };
                  },
                  params: [
                      {
                          name: "maxValue"
                      },
                      {
                          name: "message"
                      }
                  ],
                  async: false
              }
          }/**SCHEMA_VALIDATORS*/
	};
});