using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Users;

namespace TigerViewAPI.Data.Configurations.Users
{
    public class UserConfiguration : IEntityTypeConfiguration<User>
    {
        public void Configure(EntityTypeBuilder<User> builder)
        {
            // Table
            builder.ToTable("users");

            // Primary Key
            builder.HasKey(x=>x.Id);

            // Properties
            builder.Property(x => x.Id)
                .HasColumnName("id");

            builder.Property(x => x.RoleId)
                .HasColumnName("role_id");
                
            builder.Property(x => x.FirstName)
                .HasColumnName("first_name")
                .HasMaxLength(100)
                .IsRequired();

            builder.Property(x => x.LastName)
               .HasColumnName("last_name")
               .HasMaxLength(100)
               .IsRequired();

            builder.Property(x => x.Email)
                .HasColumnName("email")
                .HasMaxLength(254)
                .IsRequired();

            builder.Property(x=>x.PasswordHash)
                .HasColumnName ("password_hash")
                .HasMaxLength (255)
                .IsRequired ();

            builder.Property(x => x.LastLogin)
                .HasColumnName("last_login");

            builder.Property(x => x.CreatedOn)
                .HasColumnName("created_on");

            builder.Property(x => x.CreatedBy)
                .HasColumnName("created_by");

            builder.Property(x => x.ModifiedOn)
                .HasColumnName("modified_on");

            builder.Property(x => x.ModifiedBy)
                .HasColumnName("modified_by");

            builder.Property(x=>x.IsDeleted)
                .HasColumnName("is_deleted")
                .HasDefaultValue (false);

            builder.Property(x => x.DeletedOn)
                .HasColumnName("deleted_on");

            builder.Property(x => x.DeletedBy)
                .HasColumnName("deleted_by");

            // Index
            builder.HasIndex(x => x.Email)
                .IsUnique();

            // Relationship
            builder.HasOne(x => x.Role)
                .WithMany()
                .HasForeignKey(x => x.RoleId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
