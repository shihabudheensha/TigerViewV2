import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

interface UserSearchProps {
    value: string;
    onChange: (value: string) => void;
}

export default function UserSearch({
    value,
    onChange,
}: UserSearchProps) {
    return (
        <div className="tv-card tv-filter-card">

            <div className="tv-search">
                <span className="tv-search-icon">
                    <FontAwesomeIcon icon={faMagnifyingGlass} />
                </span>

                <input
                    type="text"
                    id="searchInput"
                    placeholder="Search by name, email or username..."
                    autoComplete="off"
                    value={value}
                    onChange={(event) => {
                        onChange(event.target.value);
                    }}
                />
            </div>

        </div>
    );
}