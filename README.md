# Le Petit Santa

A guided Secret Santa dinner story. The character walks between scenes automatically; the player does not explore the room or steer with arrow keys. Click or tap the on-screen buttons to continue. For dialogue choices, you can also press **1** or **2**.

## Play locally

Open `index.html` in a browser, or use VS Code Live Server. Phaser is loaded from jsDelivr, so an internet connection is required.

## Personalize the story

Edit [`personalization.js`](personalization.js) to update the restaurant, waiter and chef names, course names and descriptions, gift prompts, inside jokes, favorite foods, avatar coat/skin/hair colors, dessert, and anonymous receipt message. The file has generic defaults for each field. The recipient enters their name on the opening reservation screen. In a menu description, `{{favoriteFood1}}` and `{{insideJoke1}}` insert the first entries from those lists; change the number to use another entry.

The story has six chapters: the snowy reservation, the welcome, the fixed set menu, three small gift pauses, the main gift at dessert, and the anonymous receipt. The small gifts are clearly numbered in order. The sender remains anonymous in the game.

## Publish with GitHub Pages

In the repository's **Settings → Pages**, choose **Deploy from a branch**, select the `main` branch and `/ (root)`, then save. The published address will look like `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.
