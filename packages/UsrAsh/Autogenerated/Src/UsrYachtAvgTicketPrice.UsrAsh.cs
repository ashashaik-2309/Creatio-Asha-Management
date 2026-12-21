namespace Terrasoft.Core.Process
{

	using System;
	using System.Collections.Generic;
	using System.Collections.ObjectModel;
	using System.Drawing;
	using System.Globalization;
	using System.Text;
	using Terrasoft.Common;
	using Terrasoft.Core;
	using Terrasoft.Core.Configuration;
	using Terrasoft.Core.DB;
	using Terrasoft.Core.Entities;
	using Terrasoft.Core.Process;
	using Terrasoft.Core.Process.Configuration;

	#region Class: UsrYachtAvgTicketPriceMethodsWrapper

	/// <exclude/>
	public class UsrYachtAvgTicketPriceMethodsWrapper : ProcessModel
	{

		public UsrYachtAvgTicketPriceMethodsWrapper(Process process)
			: base(process) {
			AddScriptTaskMethod("ScriptTask1Execute", ScriptTask1Execute);
		}

		#region Methods: Private

		private bool ScriptTask1Execute(ProcessExecutingContext context) {
			  var esq = new EntitySchemaQuery(UserConnection.EntitySchemaManager, "UsrAsh");
			  var passengerCountColumn = esq.AddColumn("UsrAshPassangerCount");
			  var priceColumn = esq.AddColumn("UsrAshPrice");
			  Guid driveTypeId = Get<Guid>("DriveTypeIdParameter");
			
			  var typeFilter = esq.CreateFilterWithParameters(FilterComparisonType.Equal, "UsrAshDriveType", driveTypeId);
			  esq.Filters.Add(typeFilter);
			
			  string sqlText = esq.GetSelectQuery(UserConnection).GetSqlText();
			  Set("SqlTextParameter", sqlText);
			
			  var entityCollection = esq.GetEntityCollection(UserConnection);
			  decimal sumTicketPrices = 0;
			  int count = 0;
			  foreach (var entity in entityCollection) {
			      int passengerCount = entity.GetTypedColumnValue<int>(passengerCountColumn.Name);
			      decimal price = entity.GetTypedColumnValue<decimal>(priceColumn.Name);
			      if (passengerCount <= 0) {
			          continue; // skip yachts without passengers (avoids divide by zero)
			      }
			      sumTicketPrices += price / passengerCount;
			      count++;
			  }
			
			  decimal result = count > 0 ? sumTicketPrices / count : 0;
			  Set("AverageTicketPriceParameter", result);
			  return true;
		}

		#endregion

	}

	#endregion

}

