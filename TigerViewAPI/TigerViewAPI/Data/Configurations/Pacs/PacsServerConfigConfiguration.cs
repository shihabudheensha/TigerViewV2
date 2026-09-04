using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Pacs;
using TigerViewAPI.Entities.Users;

namespace TigerViewAPI.Data.Configurations.Pacs
{
    public class PacsServerConfigConfiguration : IEntityTypeConfiguration<PacsServerConfig>
    {
        public void Configure(EntityTypeBuilder<PacsServerConfig> builder)
        {
            builder.ToTable("pacs_server_configs");

            builder.Property(x => x.Name)
                .HasColumnName("name")
                .HasMaxLength(100)
                .IsRequired();

            builder.Property(x => x.PacsServerAddress)
                .HasColumnName("pacs_server_address")
                .HasMaxLength(255)
                .IsRequired();

            builder.Property(x => x.Port)
                .HasColumnName("port")
                .IsRequired();

            builder.Property(x => x.CallingAeTitle)
                .HasColumnName("calling_ae_title")
                .HasMaxLength(16)
                .IsRequired();

            builder.Property(x => x.CalledAeTitle)
                .HasColumnName("called_ae_title")
                .HasMaxLength(16)
                .IsRequired();

            builder.Property(x => x.IsActive)
                .HasColumnName("is_active")
                .HasDefaultValue(true)
                .IsRequired();

            builder.Property(x => x.AutoSend)
                .HasColumnName("auto_send")
                .HasDefaultValue(false)
                .IsRequired();

            builder.Property(x => x.CreatedOn)
                .HasColumnName("created_on")
                .IsRequired();

            builder.Property(x => x.CreatedBy)
                .HasColumnName("created_by")
                .IsRequired();

            builder.Property(x => x.ModifiedOn)
                .HasColumnName("modified_on")
                .IsRequired(false);

            builder.Property(x => x.ModifiedBy)
                .HasColumnName("modified_by")
                .IsRequired(false);

            builder.Property(x => x.IsDeleted)
                .HasColumnName("is_deleted")
                .HasDefaultValue(false)
                .IsRequired();

            builder.Property(x => x.DeletedOn)
                .HasColumnName("deleted_on")
                .IsRequired(false);

            builder.Property(x => x.DeletedBy)
                .HasColumnName("deleted_by")
                .IsRequired(false);

            builder.HasOne<User>()
                .WithMany()
                .HasForeignKey(x => x.CreatedBy)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne<User>()
                .WithMany()
                .HasForeignKey(x => x.ModifiedBy)
                .OnDelete(DeleteBehavior.Restrict);

            builder.HasOne<User>()
                .WithMany()
                .HasForeignKey(x => x.DeletedBy)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
