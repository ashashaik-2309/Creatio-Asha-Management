namespace Terrasoft.Configuration.UsrYachtServiceNamespace
{
	using System;
	using System.ServiceModel;
	using System.ServiceModel.Activation;
	using System.ServiceModel.Web;
	using System.Web.SessionState;
	using Terrasoft.Core.DB;
	using Terrasoft.Web.Common;

	[ServiceContract]
	[AspNetCompatibilityRequirements(RequirementsMode = AspNetCompatibilityRequirementsMode.Required)]
	public class UsrYachtService : BaseService, IReadOnlySessionState
	{
        // "Operational" yacht status (UsrStatuses lookup).
		private static readonly Guid OperationalStatusId = new Guid("422b6d6d-7c89-4305-a584-a253b5c9de63");

		/// <summary>
	   /// Returns the average price of Operational yachts with the given drive type.
		/// Returns -1 when no drive type is passed.
		/// </summary>
		[OperationContract]
		[WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
			ResponseFormat = WebMessageFormat.Json)]
		public decimal GetAvgPriceByDriveTypeId(string driveTypeId) {
			if (string.IsNullOrEmpty(driveTypeId)) {
				return -1;
			}
			// Select works on the database table directly, so use DB column names
			// (UsrAsh table, lookup columns end with "Id").
			Select select = new Select(UserConnection)
				.Column(Func.Avg("UsrAshPrice"))
				.From("UsrAsh")
				.Where("UsrAshDriveTypeId").IsEqual(Column.Parameter(new Guid(driveTypeId)))
				.And("UsrAshStatusId").IsEqual(Column.Parameter(OperationalStatusId)) as Select;
			decimal result = select.ExecuteScalar<decimal>();
			return result;
		}

		/// <summary>
		/// Simple test endpoint to check that the service is reachable.
		/// </summary>
		[OperationContract]
		[WebInvoke(Method = "GET", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
			ResponseFormat = WebMessageFormat.Json)]
		public string GetExample() {
			return "OK!";
		}
	}
}
