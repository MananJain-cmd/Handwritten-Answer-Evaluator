from PIL import Image, ImageDraw, ImageFont
import os

img = Image.new('RGB', (400, 100), color = (255, 255, 255))
d = ImageDraw.Draw(img)
d.text((10,10), "The mitochondria is the powerhouse of the cell.", fill=(0,0,0))
img.save('test_answer.jpg')

with open('test_question.txt', 'w') as f:
    f.write("What is the powerhouse of the cell?")

with open('test_reference.txt', 'w') as f:
    f.write("Mitochondria are known as the powerhouses of the cell.")

print("Test files created.")
