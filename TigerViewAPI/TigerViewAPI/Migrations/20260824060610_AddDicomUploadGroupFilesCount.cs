using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TigerViewAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddDicomUploadGroupFilesCount : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "failed_files",
                table: "dicom_upload_groups",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "successful_files",
                table: "dicom_upload_groups",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<int>(
                name: "total_files",
                table: "dicom_upload_groups",
                type: "int",
                nullable: false,
                defaultValue: 0);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "failed_files",
                table: "dicom_upload_groups");

            migrationBuilder.DropColumn(
                name: "successful_files",
                table: "dicom_upload_groups");

            migrationBuilder.DropColumn(
                name: "total_files",
                table: "dicom_upload_groups");
        }
    }
}
