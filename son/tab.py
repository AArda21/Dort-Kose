import sys
from PIL import Image
L=sys.argv[2:];im=[Image.open(f'film/g-{n}.jpg').resize((774,358)) for n in L];a=Image.new('RGB',(1552,362*((len(L)+1)//2)))
for i,m in enumerate(im): a.paste(m,(i%2*778,i//2*362))
a.save(f'film/{sys.argv[1]}.jpg',quality=88)
