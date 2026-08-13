    h5gg.require(7.8);
    var modules = h5gg.getRangesList("UnityFramework");
    var base_addr = modules[0].start;
    var bone_Hips = Number(base_addr) + 0xC166CA8;
    var bone_Neck = Number(base_addr) + 0xC166D10;

    var hips = h5gg.getValue(bone_Hips, 'U64');
    var neck = h5gg.getValue(bone_Neck, 'U64');

    h5gg.setValue(bone_Hips, neck, 'U64');
    h5gg.setValue(bone_Neck, hips, 'U64');