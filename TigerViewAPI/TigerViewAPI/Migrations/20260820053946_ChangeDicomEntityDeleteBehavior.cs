using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TigerViewAPI.Migrations
{
    /// <inheritdoc />
    public partial class ChangeDicomEntityDeleteBehavior : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_dicom_images_dicom_series_series_id",
                table: "dicom_images");

            migrationBuilder.DropForeignKey(
                name: "FK_dicom_series_dicom_studies_study_id",
                table: "dicom_series");

            migrationBuilder.AddForeignKey(
                name: "FK_dicom_images_dicom_series_series_id",
                table: "dicom_images",
                column: "series_id",
                principalTable: "dicom_series",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);

            migrationBuilder.AddForeignKey(
                name: "FK_dicom_series_dicom_studies_study_id",
                table: "dicom_series",
                column: "study_id",
                principalTable: "dicom_studies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_dicom_images_dicom_series_series_id",
                table: "dicom_images");

            migrationBuilder.DropForeignKey(
                name: "FK_dicom_series_dicom_studies_study_id",
                table: "dicom_series");

            migrationBuilder.AddForeignKey(
                name: "FK_dicom_images_dicom_series_series_id",
                table: "dicom_images",
                column: "series_id",
                principalTable: "dicom_series",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_dicom_series_dicom_studies_study_id",
                table: "dicom_series",
                column: "study_id",
                principalTable: "dicom_studies",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
