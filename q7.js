function formatName(firstName, lastName) {
    let first = firstName.trim();
    let last = lastName.trim().toUpperCase();

    let formattedFirst = first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();

    return `${last}, ${formattedFirst}`;
}

console.log(formatName("  ajibola  ", "  akinsola  "));