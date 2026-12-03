var isDate = function (input) {
  if (input === null || input === undefined) {
        return false;
    }

    let date = new Date(input);

    if (isNaN(date.getTime())) {
        return false;
    }

    return true;
};
	
};

// Do not change the code below.
const input = prompt("Enter Date.");
alert(isDate(input));
