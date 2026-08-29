import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface PatientSearchProps {
    value: string;
    onChange: (value: string) => void;
}

export default function PatientSearch({
    value,
    onChange,
}: PatientSearchProps) {
    return (
        <div className="tv-card tv-filter-card patient-filter-card">

            <div className="patient-search-wrapper">

                <div className="tv-search">

                    <span className="tv-search-icon">
                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                    </span>

                    <input
                        type="text"
                        id="patientSearch"
                        placeholder="Search patient name, mobile number or patient ID..."
                        autoComplete="off"
                        value={value}
                        onChange={(event) => {
                            onChange(event.target.value);
                        }}
                    />

                </div>

            </div>

        </div>
    )
}
