function f() {
	if (a) {
		if (b) {
			if (c) {
				if (d) {
					return fixer.replaceTextRange(
						[previous.range[1], first.range[0]],
						before + after,
					);
				}
			}
		}
	}
}
