using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TigerViewAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddPacsServerToDicomPacsJob : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "pacs_server_config_id",
                table: "dicom_pacs_jobs",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.CreateIndex(
                name: "IX_dicom_pacs_jobs_dicom_image_id_pacs_server_config_id",
                table: "dicom_pacs_jobs",
                columns: new[] { "dicom_image_id", "pacs_server_config_id" },
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_dicom_pacs_jobs_pacs_server_config_id",
                table: "dicom_pacs_jobs",
                column: "pacs_server_config_id");

            migrationBuilder.AddForeignKey(
                name: "FK_dicom_pacs_jobs_pacs_server_configs_pacs_server_config_id",
                table: "dicom_pacs_jobs",
                column: "pacs_server_config_id",
                principalTable: "pacs_server_configs",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_dicom_pacs_jobs_pacs_server_configs_pacs_server_config_id",
                table: "dicom_pacs_jobs");

            migrationBuilder.DropIndex(
                name: "IX_dicom_pacs_jobs_dicom_image_id_pacs_server_config_id",
                table: "dicom_pacs_jobs");

            migrationBuilder.DropIndex(
                name: "IX_dicom_pacs_jobs_pacs_server_config_id",
                table: "dicom_pacs_jobs");

            migrationBuilder.DropColumn(
                name: "pacs_server_config_id",
                table: "dicom_pacs_jobs");
        }
    }
}
