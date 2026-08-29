using System;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace TigerViewAPI.Migrations
{
    /// <inheritdoc />
    public partial class AddDicomTables : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "dicom_studies",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    study_instance_uid = table.Column<string>(type: "varchar(64)", maxLength: 64, nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    patient_id = table.Column<int>(type: "int", nullable: false),
                    study_date = table.Column<DateOnly>(type: "date", nullable: true),
                    study_description = table.Column<string>(type: "varchar(255)", maxLength: 255, nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_dicom_studies", x => x.Id);
                    table.ForeignKey(
                        name: "FK_dicom_studies_patients_patient_id",
                        column: x => x.patient_id,
                        principalTable: "patients",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "dicom_series",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    series_instance_uid = table.Column<string>(type: "varchar(64)", maxLength: 64, nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    study_id = table.Column<int>(type: "int", nullable: false),
                    series_number = table.Column<int>(type: "int", nullable: true),
                    series_description = table.Column<string>(type: "varchar(255)", maxLength: 255, nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_dicom_series", x => x.Id);
                    table.ForeignKey(
                        name: "FK_dicom_series_dicom_studies_study_id",
                        column: x => x.study_id,
                        principalTable: "dicom_studies",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateTable(
                name: "dicom_images",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("MySql:ValueGenerationStrategy", MySqlValueGenerationStrategy.IdentityColumn),
                    sop_instance_uid = table.Column<string>(type: "varchar(64)", maxLength: 64, nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    series_id = table.Column<int>(type: "int", nullable: false),
                    group_id = table.Column<int>(type: "int", nullable: false),
                    file_name = table.Column<string>(type: "varchar(255)", maxLength: 255, nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    file_path = table.Column<string>(type: "varchar(500)", maxLength: 500, nullable: false)
                        .Annotation("MySql:CharSet", "utf8mb4"),
                    thumbnail_path = table.Column<string>(type: "varchar(500)", maxLength: 500, nullable: true)
                        .Annotation("MySql:CharSet", "utf8mb4")
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_dicom_images", x => x.Id);
                    table.ForeignKey(
                        name: "FK_dicom_images_dicom_series_series_id",
                        column: x => x.series_id,
                        principalTable: "dicom_series",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_dicom_images_dicom_upload_groups_group_id",
                        column: x => x.group_id,
                        principalTable: "dicom_upload_groups",
                        principalColumn: "id",
                        onDelete: ReferentialAction.Restrict);
                })
                .Annotation("MySql:CharSet", "utf8mb4");

            migrationBuilder.CreateIndex(
                name: "IX_dicom_images_group_id",
                table: "dicom_images",
                column: "group_id");

            migrationBuilder.CreateIndex(
                name: "IX_dicom_images_series_id",
                table: "dicom_images",
                column: "series_id");

            migrationBuilder.CreateIndex(
                name: "IX_dicom_images_sop_instance_uid",
                table: "dicom_images",
                column: "sop_instance_uid",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_dicom_series_series_instance_uid",
                table: "dicom_series",
                column: "series_instance_uid",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_dicom_series_study_id",
                table: "dicom_series",
                column: "study_id");

            migrationBuilder.CreateIndex(
                name: "IX_dicom_studies_patient_id",
                table: "dicom_studies",
                column: "patient_id");

            migrationBuilder.CreateIndex(
                name: "IX_dicom_studies_study_instance_uid",
                table: "dicom_studies",
                column: "study_instance_uid",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "dicom_images");

            migrationBuilder.DropTable(
                name: "dicom_series");

            migrationBuilder.DropTable(
                name: "dicom_studies");
        }
    }
}
