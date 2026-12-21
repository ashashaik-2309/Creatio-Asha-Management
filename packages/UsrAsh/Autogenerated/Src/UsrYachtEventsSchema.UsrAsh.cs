namespace Terrasoft.Configuration
{

	using System;
	using System.Collections.Generic;
	using System.Collections.ObjectModel;
	using System.Globalization;
	using Terrasoft.Common;
	using Terrasoft.Core;
	using Terrasoft.Core.Configuration;

	#region Class: UsrYachtEventsSchema

	/// <exclude/>
	public class UsrYachtEventsSchema : Terrasoft.Core.SourceCodeSchema
	{

		#region Constructors: Public

		public UsrYachtEventsSchema(SourceCodeSchemaManager sourceCodeSchemaManager)
			: base(sourceCodeSchemaManager) {
		}

		public UsrYachtEventsSchema(UsrYachtEventsSchema source)
			: base( source) {
		}

		#endregion

		#region Methods: Protected

		protected override void InitializeProperties() {
			base.InitializeProperties();
			UId = new Guid("f0cf3515-69eb-456a-b93b-cc1ef4b36a03");
			Name = "UsrYachtEvents";
			ParentSchemaUId = new Guid("50e3acc0-26fc-4237-a095-849a1d534bd3");
			CreatedInPackageId = new Guid("1154c3ad-60a9-4e5e-a248-3ae4a89885ae");
			ZipBody = new byte[] { 31,139,8,0,0,0,0,0,4,0,141,146,193,106,27,49,16,134,239,129,188,195,176,167,93,48,162,185,54,109,160,54,110,8,132,164,196,235,66,40,61,200,218,241,90,69,43,45,26,173,83,183,228,221,59,146,28,39,182,83,146,57,44,214,232,215,55,243,143,199,202,14,169,151,10,161,70,239,37,185,101,16,19,103,151,186,29,188,12,218,217,211,147,191,167,39,0,48,144,182,45,204,54,20,176,59,127,145,121,249,172,235,156,253,223,157,71,49,181,65,7,141,244,14,137,152,174,209,134,173,242,71,202,110,82,234,90,115,3,22,125,57,83,43,236,228,13,183,15,159,161,152,147,191,151,106,21,138,234,103,122,210,15,11,163,21,40,35,137,32,221,188,194,128,143,48,150,132,175,220,36,70,246,13,207,52,183,230,102,117,131,176,118,186,129,91,59,147,107,182,80,186,197,47,84,1,8,109,131,126,4,25,55,198,37,251,73,208,47,190,37,192,106,71,123,230,198,88,112,7,98,199,122,130,96,117,190,167,202,80,216,68,39,236,183,204,231,42,203,247,165,13,42,221,73,3,189,215,42,206,38,189,17,151,24,234,77,143,205,196,153,161,179,223,165,25,240,211,86,121,81,198,241,125,139,242,226,160,172,94,66,153,57,23,112,246,33,70,181,119,191,111,37,6,138,43,154,72,171,208,96,195,197,131,31,144,145,71,50,10,62,254,251,188,123,36,91,172,177,235,141,12,177,91,139,15,112,237,148,52,250,143,92,24,156,37,93,153,61,204,9,61,239,166,229,105,243,98,138,59,36,55,120,197,26,231,25,50,58,42,18,99,183,25,121,161,138,17,20,71,120,18,105,30,87,84,59,55,214,109,62,21,149,168,221,182,124,245,182,5,110,61,39,196,87,231,59,25,202,3,107,92,151,7,8,60,65,152,206,239,14,231,28,35,172,188,123,72,254,167,191,21,246,209,226,19,228,64,253,184,59,229,95,252,125,252,7,44,139,19,44,200,3,0,0 };
		}

		protected override void InitializeLocalizableStrings() {
			base.InitializeLocalizableStrings();
			SetLocalizableStringsDefInheritance();
			LocalizableStrings.Add(CreatevalueisToBigLocalizableString());
		}

		protected virtual SchemaLocalizableString CreatevalueisToBigLocalizableString() {
			SchemaLocalizableString localizableString = new SchemaLocalizableString() {
				UId = new Guid("edc278d7-ca9d-3843-f3e7-27542089ff6a"),
				Name = "valueisToBig",
				CreatedInPackageId = new Guid("1154c3ad-60a9-4e5e-a248-3ae4a89885ae"),
				CreatedInSchemaUId = new Guid("f0cf3515-69eb-456a-b93b-cc1ef4b36a03"),
				ModifiedInSchemaUId = new Guid("f0cf3515-69eb-456a-b93b-cc1ef4b36a03")
			};
			return localizableString;
		}

		#endregion

		#region Methods: Public

		public override void GetParentRealUIds(Collection<Guid> realUIds) {
			base.GetParentRealUIds(realUIds);
			realUIds.Add(new Guid("f0cf3515-69eb-456a-b93b-cc1ef4b36a03"));
		}

		#endregion

	}

	#endregion

}

