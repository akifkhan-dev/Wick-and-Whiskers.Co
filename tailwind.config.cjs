// Rebuild with npx tailwindcss@3.4.17 -c tailwind.config.cjs -o wick.css --minify
module.exports = {
  content: ['./index.html'],
theme: {
        extend: {
          colors: {
            plum: '#503364', ink: '#1e1025',
            canvas: '#8466AB',
            forest: '#F5EDDC',
            forestDark: '#162609',
            obsidian: '#3F2614',
            honey: '#B6F01F',
            amberGlow: '#FF377A',
            sage: '#AC97C6',
            sageDeep: '#36496B',
          },
        
fontFamily: {
  sans: ['"Manrope"', 'system-ui', 'sans-serif'],
  display: ['"Marcellus"', 'Georgia', 'serif'],
  mono: ['"DM Mono"', 'monospace'],
},

          borderRadius: {
            '3xl': '24px',
            '4xl': '32px',
          },
        },
      },
    };
