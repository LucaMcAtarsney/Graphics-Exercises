#version 410

in vec3 v2fColor;
uniform vec3 uBaseColor;

out vec4 oColor;

void main()
{
    oColor = vec4(uBaseColor * v2fColor, 1.0);
}
