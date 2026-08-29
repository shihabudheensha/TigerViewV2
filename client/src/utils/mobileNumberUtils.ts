import { parsePhoneNumberFromString } from "libphonenumber-js";

export const formatPhoneNumber = (
    phoneNumber: string | null
): string => {
    if (!phoneNumber) {
        return "";
    }

    return (
        parsePhoneNumberFromString(phoneNumber)
            ?.formatInternational() ?? phoneNumber
    );
};