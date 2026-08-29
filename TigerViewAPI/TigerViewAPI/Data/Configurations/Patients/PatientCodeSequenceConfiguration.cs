using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TigerViewAPI.Entities.Patients;

namespace TigerViewAPI.Data.Configurations.Patients
{
    public class PatientCodeSequenceConfiguration
         : IEntityTypeConfiguration<PatientCodeSequence>
    {
        public void Configure(EntityTypeBuilder<PatientCodeSequence> builder)
        {
            builder.ToTable("patient_code_sequences");

            builder.HasKey(x => x.Id);

            builder.Property(x => x.Id)
                .HasColumnName("id");

            builder.Property(x => x.NextNumber)
                .HasColumnName("next_number")
                .IsRequired();
        }
    }
}
