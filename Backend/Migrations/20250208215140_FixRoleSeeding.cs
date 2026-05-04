using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Backend.Migrations
{
    /// <inheritdoc />
    public partial class FixRoleSeeding : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "8ff7013f-aea4-4fb6-afd1-b24d8e614105");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "ca1a99fb-fe54-49b6-be74-a5bded787a5f");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "f8cf6190-9d8f-43a6-ba2e-80d2492693e1");

            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[,]
                {
                    { "0da93e78-136e-46f2-acdf-a7dacbc2fbad", null, "LabTechnician", "LABTECHNICIAN" },
                    { "4e90d29e-be2f-4de2-b3dd-d96220ca5061", null, "Patient", "PATIENT" },
                    { "91f03802-c83a-4dfb-aacd-5a305bbdfa1a", null, "Admin", "ADMIN" }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "0da93e78-136e-46f2-acdf-a7dacbc2fbad");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "4e90d29e-be2f-4de2-b3dd-d96220ca5061");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "91f03802-c83a-4dfb-aacd-5a305bbdfa1a");

            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[,]
                {
                    { "8ff7013f-aea4-4fb6-afd1-b24d8e614105", null, "LabTechnician", "LABTECHNICIAN" },
                    { "ca1a99fb-fe54-49b6-be74-a5bded787a5f", null, "Patient", "PATIENT" },
                    { "f8cf6190-9d8f-43a6-ba2e-80d2492693e1", null, "Admin", "ADMIN" }
                });
        }
    }
}
