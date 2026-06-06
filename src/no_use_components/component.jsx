<div class="min-screen flex flex-col justify-center bg-slate-100">
  <div class="group h-96 w-96 [perspective:1000px]">
    <div class="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">

      <!-- Card front face -->
      <div class="absoute inset-0 ">
        <img class="h-full w-full rounded-xl object-cover shadow-xl shadow-black" src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/content/content-gallery-3.png"></img>
      </div>

      <!-- Card back face -->
      <div class="absolute inset-0 h-full w-full rounded-xl bg-black/40 px-12 text-center text-slate-200 [transform:rotateY(180deg)] [backface-visibility:hidden]">
        <div class="flex min-h-full flex-col items-center justify-center">
          <h1 class="text-3xl font-bold">Estudio 1</h1>
          <p class="text-lg">Artes</p>
          <p class="text-base">Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
          <button class="mt-2 rounded-md bg-neutral-800 py-1 px-2 text-sm hover:bg-neutral-900">READ MORE</button>
        </div>

      </div>


    </div>
  </div>
</div>
