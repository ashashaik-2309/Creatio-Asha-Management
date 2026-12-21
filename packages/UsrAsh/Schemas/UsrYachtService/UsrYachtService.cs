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
		// "Afloat" yacht status (UsrStatuses). Hard-coded for the course example;
		// a better approach is to read the Id from a system setting.
		private static readonly Guid AfloatStatusId = new Guid("f6ec04a6-3fb6-44ed-b171-cbdef620afbd");

		/// <summary>
		/// Returns the maximum price of afloat yachts with the given drive type.
		/// Returns -1 when no drive type is passed.
		/// </summary>
		[OperationContract]
		[WebInvoke(Method = "POST", RequestFormat = WebMessageFormat.Json, BodyStyle = WebMessageBodyStyle.Wrapped,
			ResponseFormat = WebMessageFormat.Json)]
		public decimal GetMaxPriceByDriveTypeId(string driveTypeId) {
			if (string.IsNullOrEmpty(driveTypeId)) {
				return -1;
			}
			// Select works on the database table directly, so use DB column names
			// (UsrAsh table, lookup columns end with "Id").
			Select select = new Select(UserConnection)
				.Column(Func.Max("UsrAshPrice"))
				.From("UsrAsh")
				.Where("UsrAshDriveTypeId").IsEqual(Column.Parameter(new Guid(driveTypeId)))
				.And("UsrAshStatusId").IsEqual(Column.Parameter(AfloatStatusId)) as Select;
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
