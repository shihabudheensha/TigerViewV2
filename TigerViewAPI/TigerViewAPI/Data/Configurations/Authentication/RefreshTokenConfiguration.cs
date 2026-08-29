using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Authentication;
using TigerViewAPI.Entities.Users;

namespace TigerViewAPI.Data.Configurations.Authentication
{
    public class RefreshTokenConfiguration : IEntityTypeConfiguration<RefreshToken>
    {
        public void Configure(EntityTypeBuilder<RefreshToken> builder)
        {
            builder.ToTable("refresh_tokens");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.Id)
                .HasColumnName("id");

            builder.Property(x => x.UserId)
                .HasColumnName("user_id")
                .IsRequired();

            builder.Property(x => x.TokenHash)
                .HasColumnName("token_hash")
                .IsRequired()
                .HasMaxLength(64);

            builder.Property(x => x.CreatedOn)
                .HasColumnName("created_on")
                .IsRequired();

            builder.Property(x => x.ExpiresOn)
                .HasColumnName("expires_on")
                .IsRequired();

            builder.Property(x => x.RevokedOn)
                .HasColumnName("revoked_on")
                .IsRequired(false);

            builder.HasOne<User>()
            .WithMany()
            .HasForeignKey(x => x.UserId)
            .OnDelete(DeleteBehavior.Cascade);

            builder.HasIndex(x => x.TokenHash)
                .IsUnique();
        }
    }
}
